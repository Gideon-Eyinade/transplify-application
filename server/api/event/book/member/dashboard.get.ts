import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const { memberId } = getQuery(event) as { memberId: string };

  if (!memberId) throw createError({ statusCode: 400, statusMessage: "memberId is required" });

  const { data: member } = await client
    .from("event_members")
    .select("id, name, email, phone")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const { data: wallet } = await client
    .from("event_member_wallets")
    .select("balance")
    .eq("member_id", memberId)
    .single();

  const { data: subscriptions, error: subsErr } = await client
    .from("event_member_subscriptions")
    .select("id, status, weekly_amount, next_billing_date, bus_id")
    .eq("member_id", memberId)
    .in("status", ["active", "paused"])
    .order("created_at", { ascending: false });

  if (subsErr) console.error("[dashboard] subscriptions query error:", subsErr);

  const busIds = Array.from(new Set((subscriptions || []).map((s: any) => s.bus_id).filter(Boolean)));
  let busMap: Record<string, string> = {};
  if (busIds.length) {
    const { data: buses } = await client
      .from("event_buses")
      .select("id, name")
      .in("id", busIds);
    busMap = Object.fromEntries((buses || []).map((b: any) => [b.id, b.name]));
  }

  const subs = (subscriptions || []).map((s: any) => ({
    id: s.id,
    status: s.status,
    weekly_amount: s.weekly_amount,
    next_billing_date: s.next_billing_date,
    bus_id: s.bus_id,
    bus_name: busMap[s.bus_id] ?? "Bus",
  }));

  // Keep `subscription` for back-compat (first active/paused sub)
  const subscription = subs[0] ?? null;

  const { data: recentTransactions } = await client
    .from("event_member_wallet_transactions")
    .select("id, amount, type, description, status, created_at")
    .eq("member_id", memberId)
    .order("created_at", { ascending: false })
    .limit(3);

  // Fetch recent bookings by member email or phone
  const conditions: string[] = [];
  if (member.email) conditions.push(`user_email.eq.${member.email}`);
  if (member.phone) conditions.push(`user_phone.eq.${member.phone}`);

  // Include subscribed bookings (auto-reserved via subscription) alongside paid ones
  const recentBookingsQuery = conditions.length
    ? await client
        .from("event_bookings")
        .select(`*, session:event_booking_sessions(*, bus:event_buses(*))`)
        .or(conditions.join(","))
        .in("payment_status", ["paid", "subscribed"])
        .order("created_at", { ascending: false })
        .limit(5)
    : { data: [] };

  const recentBookings = (recentBookingsQuery.data || []).map((b: any) => ({
    id: b.id,
    seat_number: b.seat_number,
    payment_status: b.payment_status,
    amount: b.amount,
    created_at: b.created_at,
    session_key: b.session?.session_key ?? "—",
    week_date: b.session?.week_date ?? "—",
    bus_name: b.session?.bus?.name ?? "—",
  }));

  return {
    member,
    wallet_balance: wallet?.balance ?? 0,
    subscription: subscription ?? null,
    subscriptions: subs,
    recent_transactions: recentTransactions || [],
    recent_bookings: recentBookings,
  };
});
