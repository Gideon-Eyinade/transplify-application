import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);

  const [bookingsRes, subscriptionsRes, walletTxRes] = await Promise.all([
    client
      .from("event_bookings")
      .select(`
        id, user_name, user_phone, seat_number, amount, payment_status, created_at,
        session:event_booking_sessions(session_key, week_date, bus:event_buses(name))
      `)
      .order("created_at", { ascending: false })
      .limit(20),

    client
      .from("event_member_subscriptions")
      .select(`
        id, status, weekly_amount, created_at,
        member:event_members(name, email, phone)
      `)
      .order("created_at", { ascending: false })
      .limit(20),

    client
      .from("event_member_wallet_transactions")
      .select(`
        id, amount, type, description, status, created_at,
        member:event_members(name, phone)
      `)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const bookings = (bookingsRes.data || []).map((b: any) => ({
    id: b.id,
    type: "booking",
    user_name: b.user_name,
    user_phone: b.user_phone,
    seat_number: b.seat_number,
    amount: b.amount,
    payment_status: b.payment_status,
    session_key: b.session?.session_key ?? "—",
    bus_name: b.session?.bus?.name ?? "—",
    week_date: b.session?.week_date ?? "—",
    created_at: b.created_at,
  }));

  const subscriptions = (subscriptionsRes.data || []).map((s: any) => ({
    id: s.id,
    type: "subscription",
    member_name: s.member?.name ?? "—",
    member_phone: s.member?.phone ?? "—",
    status: s.status,
    weekly_amount: s.weekly_amount,
    created_at: s.created_at,
  }));

  const wallet_transactions = (walletTxRes.data || []).map((t: any) => ({
    id: t.id,
    type: "wallet",
    member_name: t.member?.name ?? "—",
    member_phone: t.member?.phone ?? "—",
    tx_type: t.type,
    amount: t.amount,
    description: t.description,
    status: t.status,
    created_at: t.created_at,
  }));

  return { bookings, subscriptions, wallet_transactions };
});
