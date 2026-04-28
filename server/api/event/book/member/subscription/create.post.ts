import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { memberId, session_id, weeks = 1 } = body;

  if (!memberId || !session_id) {
    throw createError({ statusCode: 400, statusMessage: "memberId and session_id are required" });
  }

  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const { data: session } = await client
    .from("event_booking_sessions")
    .select("id, bus_id, amount_per_seat, session_key, week_date")
    .eq("id", session_id)
    .eq("is_open", true)
    .single();

  if (!session) throw createError({ statusCode: 404, statusMessage: "Session not found or no longer open" });

  const bus_id = session.bus_id;

  // Block only duplicate subscriptions for the same bus — users may hold
  // multiple subscriptions across different bus links.
  const { data: existing } = await client
    .from("event_member_subscriptions")
    .select("id")
    .eq("member_id", memberId)
    .eq("bus_id", bus_id)
    .in("status", ["active", "paused"])
    .maybeSingle();

  if (existing) {
    throw createError({
      statusCode: 409,
      statusMessage: "You already have an active subscription for this bus. Cancel it first or pick a different bus.",
    });
  }
  const weeklyAmount = session.amount_per_seat ?? 0;

  const { data: wallet } = await client
    .from("event_member_wallets")
    .select("balance")
    .eq("member_id", memberId)
    .single();

  const requiredWeeks = Math.max(1, Number(weeks));
  const currentBalance = wallet?.balance ?? 0;

  // Always require at least 1 week's amount to activate
  if (weeklyAmount > 0 && currentBalance < weeklyAmount) {
    throw createError({
      statusCode: 400,
      statusMessage: `Insufficient balance. You need at least ₦${weeklyAmount.toLocaleString()} to activate a subscription.`,
    });
  }

  const today = new Date();
  const daysUntilSunday = today.getDay() === 0 ? 7 : 7 - today.getDay();
  const nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilSunday);

  const { data: sub, error } = await client
    .from("event_member_subscriptions")
    .insert({
      member_id: memberId,
      bus_id,
      weekly_amount: weeklyAmount,
      status: "active",
      next_billing_date: nextSunday.toISOString().split("T")[0],
    })
    .select()
    .single();

  if (error) throw createError({ statusCode: 500, statusMessage: error.message });

  // Deduct first week's amount from wallet immediately
  if (weeklyAmount > 0) {
    const newBalance = currentBalance - weeklyAmount;
    await client
      .from("event_member_wallets")
      .update({ balance: newBalance })
      .eq("member_id", memberId);

    await client
      .from("event_member_wallet_transactions")
      .insert({
        member_id: memberId,
        amount: weeklyAmount,
        type: "debit",
        description: `Subscription activation — week 1`,
        status: "completed",
      });
  }

  // Reserve a seat in the session for this subscriber
  const { data: takenSeats } = await client
    .from("event_bookings")
    .select("seat_number")
    .eq("session_id", session_id)
    .in("payment_status", ["paid", "subscribed"]);

  const taken = new Set((takenSeats || []).map((b: any) => b.seat_number));
  const { data: sessionInfo } = await client
    .from("event_booking_sessions")
    .select("seats_available")
    .eq("id", session_id)
    .single();

  const totalSeats = sessionInfo?.seats_available ?? 14;
  let reservedSeat: number | null = null;
  for (let i = 1; i <= totalSeats; i++) {
    if (!taken.has(i)) { reservedSeat = i; break; }
  }

  if (reservedSeat !== null) {
    await client.from("event_bookings").insert({
      session_id,
      user_name: memberId,
      user_phone: "",
      seat_number: reservedSeat,
      amount: weeklyAmount,
      payment_status: "subscribed",
      paystack_reference: `sub-${sub.id}`,
    });
  }

  return { subscription: sub, session_key: session?.session_key ?? null, weekly_amount: weeklyAmount, reserved_seat: reservedSeat };
});
