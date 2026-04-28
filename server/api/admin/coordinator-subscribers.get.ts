import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const adminId = query.adminId as string;

  if (!adminId) {
    throw createError({ statusCode: 400, statusMessage: "adminId is required" });
  }

  const client = serverSupabaseServiceRole(event);

  // Get all sessions created by this admin
  const { data: sessions, error: sessionsErr } = await client
    .from("event_booking_sessions")
    .select("id, session_key, week_date, seats_available, amount_per_seat, is_open")
    .eq("created_by", adminId)
    .order("created_at", { ascending: false });

  if (sessionsErr) {
    throw createError({ statusCode: 500, statusMessage: sessionsErr.message });
  }

  if (!sessions?.length) {
    return { sessions: [], bookings: [] };
  }

  const sessionIds = sessions.map((s: any) => s.id);

  // Get all bookings for those sessions
  const { data: bookings, error: bookingsErr } = await client
    .from("event_bookings")
    .select("id, user_name, user_phone, user_email, seat_number, amount, payment_status, created_at, session_id")
    .in("session_id", sessionIds)
    .order("created_at", { ascending: false });

  if (bookingsErr) {
    throw createError({ statusCode: 500, statusMessage: bookingsErr.message });
  }

  // Map session_id → session_key for easy lookup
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

  return {
    sessions: sessions.map((s: any) => ({
      id: s.id,
      session_key: s.session_key,
      week_date: s.week_date,
      seats_available: s.seats_available,
      amount_per_seat: s.amount_per_seat,
      is_open: s.is_open,
    })),
    bookings: mappedBookings,
  };
});
