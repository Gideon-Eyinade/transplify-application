import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  // 5 wallet payment attempts per minute per IP
  enforceRateLimit(event, "payment:wallet", 5, 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { session_id, user_name, user_phone, user_email, seat_numbers, member_id, passenger_names, passenger_phones } = body;

  const seats: number[] = seat_numbers ?? [];

  if (!session_id || !user_name || !user_phone || !seats.length || !member_id) {
    throw createError({
      statusCode: 400,
      statusMessage: "session_id, user_name, user_phone, seat_numbers, and member_id are required",
    });
  }

  // Verify member exists
  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", member_id)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  // Validate session
  const { data: session } = await client
    .from("event_booking_sessions")
    .select("*")
    .eq("id", session_id)
    .single();

  if (!session) throw createError({ statusCode: 404, statusMessage: "Session not found" });
  if (!session.is_open) throw createError({ statusCode: 400, statusMessage: "This booking session is closed" });

  const totalAmount = session.amount_per_seat * seats.length;

  // Check wallet balance
  const { data: wallet } = await client
    .from("event_member_wallets")
    .select("balance")
    .eq("member_id", member_id)
    .single();

  if (!wallet || (wallet.balance ?? 0) < totalAmount) {
    throw createError({
      statusCode: 400,
      statusMessage: `Insufficient wallet balance. Need ₦${totalAmount.toLocaleString()}, have ₦${(wallet?.balance ?? 0).toLocaleString()}.`,
    });
  }

  // Check none of the requested seats are already booked
  const { data: alreadyBooked } = await client
    .from("event_bookings")
    .select("seat_number")
    .eq("session_id", session_id)
    .eq("payment_status", "paid")
    .in("seat_number", seats);

  if (alreadyBooked?.length) {
    const taken = alreadyBooked.map((b: any) => b.seat_number).join(", ");
    throw createError({ statusCode: 409, statusMessage: `Seat(s) ${taken} already booked` });
  }

  // Check capacity
  const { data: paidBookings } = await client
    .from("event_bookings")
    .select("id")
    .eq("session_id", session_id)
    .eq("payment_status", "paid");

  const paidCount = paidBookings?.length || 0;
  if (paidCount + seats.length > session.seats_available) {
    throw createError({ statusCode: 400, statusMessage: "Not enough seats available for this session" });
  }

  const walletRef = `wallet-${member_id}-${Date.now()}`;

  // Create one booking record per seat, using per-seat name/phone when provided
  const names: string[] = Array.isArray(passenger_names) ? passenger_names : [];
  const phones: string[] = Array.isArray(passenger_phones) ? passenger_phones : [];
  const insertRows = seats.map((seat_number, i) => ({
    session_id,
    user_name: names[i]?.trim() || user_name,
    user_phone: phones[i]?.trim() || user_phone,
    seat_number,
    amount: session.amount_per_seat,
    payment_status: "paid",
    paystack_reference: walletRef,
    ...(user_email ? { user_email } : {}),
  }));

  const { data: newBookings, error: insertError } = await client
    .from("event_bookings")
    .insert(insertRows)
    .select();

  if (insertError) throw createError({ statusCode: 500, statusMessage: insertError.message });

  // Deduct from member wallet
  await client
    .from("event_member_wallets")
    .update({ balance: (wallet.balance ?? 0) - totalAmount })
    .eq("member_id", member_id);

  await client.from("event_member_wallet_transactions").insert({
    member_id,
    amount: totalAmount,
    type: "debit",
    description: `Seat booking — ${seats.length} seat(s) (${session.session_key ?? ""})`,
    status: "completed",
  });

  // Credit admin wallet for total amount
  const busId = session.bus_id;
  if (busId) {
    const { data: adminForBus } = await client
      .from("event_admins")
      .select("id")
      .eq("bus_id", busId)
      .single();

    if (adminForBus) {
      const adminId = adminForBus.id;

      const { data: existingWallet } = await client
        .from("event_wallets")
        .select("*")
        .eq("admin_id", adminId)
        .single();

      if (existingWallet) {
        await client
          .from("event_wallets")
          .update({ balance: (existingWallet.balance || 0) + totalAmount })
          .eq("admin_id", adminId);
      } else {
        await client
          .from("event_wallets")
          .insert({ admin_id: adminId, balance: totalAmount, is_enabled: true });
      }

      await client.from("event_wallet_transactions").insert({
        admin_id: adminId,
        booking_id: newBookings![0].id,
        amount: totalAmount,
        type: "credit",
        description: `Wallet payment for ${seats.length} seat(s) by member ${member_id}`,
      });
    }
  }

  return {
    bookings: newBookings,
    seat_numbers: seats,
    total_amount: totalAmount,
    user_name,
    user_phone,
    user_email: user_email || null,
    bus_name: session.bus_name ?? null,
    week_date: session.week_date,
  };
});
