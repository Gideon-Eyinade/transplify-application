import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const adminId = query.adminId as string;

  if (!adminId) {
    throw createError({ statusCode: 400, statusMessage: "adminId is required" });
  }

  const client = serverSupabaseServiceRole(event);

  // Get all sessions this admin created
  const { data: sessions, error: sessionsErr } = await client
    .from("event_booking_sessions")
    .select("id, session_key, week_date, seats_available, amount_per_seat, is_open, created_at")
    .eq("created_by", adminId)
    .order("created_at", { ascending: false });

  if (sessionsErr) {
    throw createError({ statusCode: 500, statusMessage: sessionsErr.message });
  }

  if (!sessions?.length) {
    return { sessions: [], bookings: [], totals: { all: 0, paid: 0, pending: 0, subscribed: 0 } };
  }

  const sessionIds = sessions.map((s: any) => s.id);

  const { data: bookings, error: bookingsErr } = await client
    .from("event_bookings")
    .select("id, user_name, user_phone, user_email, seat_number, amount, payment_status, created_at, session_id")
    .in("session_id", sessionIds)
    .order("created_at", { ascending: false });

  if (bookingsErr) {
    throw createError({ statusCode: 500, statusMessage: bookingsErr.message });
  }

  const sessionMap: Record<string, any> = {};
  for (const s of sessions) {
    sessionMap[s.id] = s;
  }

  const mappedBookings = (bookings || []).map((b: any) => ({
    id: b.id,
    user_name: b.user_name,
    user_phone: b.user_phone,
    user_email: b.user_email,
    seat_number: b.seat_number,
    amount: b.amount,
    payment_status: b.payment_status,
    session_key: sessionMap[b.session_id]?.session_key ?? "—",
    week_date: sessionMap[b.session_id]?.week_date ?? "—",
    created_at: b.created_at,
  }));

  const totals = {
    all: mappedBookings.length,
    paid: mappedBookings.filter((b) => b.payment_status === "paid").length,
    pending: mappedBookings.filter((b) => b.payment_status === "pending").length,
    subscribed: mappedBookings.filter((b) => b.payment_status === "subscribed").length,
  };

  return { sessions, bookings: mappedBookings, totals };
});
