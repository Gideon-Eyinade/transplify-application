import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);

  const adminId = query.adminId as string;
  const sessionKey = query.session_key as string | undefined;
  const paymentStatus = query.payment_status as string | undefined;

  if (!adminId) {
    throw createError({ statusCode: 400, statusMessage: "adminId is required" });
  }

  const { data: admin } = await client
    .from("event_admins")
    .select("*")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  // Get all sessions for this admin's bus
  let sessionsQuery = client
    .from("event_booking_sessions")
    .select("id, session_key")
    .eq("bus_id", admin.bus_id);

  if (sessionKey) {
    sessionsQuery = sessionsQuery.ilike("session_key", sessionKey.trim());
  }

  const { data: sessions } = await sessionsQuery;

  if (!sessions?.length) return [];

  const sessionIds = sessions.map((s) => s.id);
  const sessionKeyMap: Record<string, string> = {};
  sessions.forEach((s) => { sessionKeyMap[s.id] = s.session_key; });

  // Fetch bookings for all matched sessions
  let bookingsQuery = client
    .from("event_bookings")
    .select("*")
    .in("session_id", sessionIds)
    .order("created_at", { ascending: false });

  if (paymentStatus) {
    bookingsQuery = bookingsQuery.eq("payment_status", paymentStatus);
  }

  const { data: bookings, error } = await bookingsQuery;

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  // Attach session_key to each booking
  return (bookings || []).map((b) => ({
    ...b,
    session_key: sessionKeyMap[b.session_id] ?? "—",
  }));
});
