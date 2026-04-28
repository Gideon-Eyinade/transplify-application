import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);
  const adminId = query.adminId as string;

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

  // Get all sessions created by this admin, newest first
  const { data: sessions, error } = await client
    .from("event_booking_sessions")
    .select("*")
    .eq("created_by", adminId)
    .order("created_at", { ascending: false });

  if (error || !sessions?.length) return [];

  // For each session, count paid bookings and revenue
  const enriched = await Promise.all(
    sessions.map(async (session) => {
      const { data: bookings } = await client
        .from("event_bookings")
        .select("id, payment_status, amount")
        .eq("session_id", session.id);

      const allBookings = bookings || [];
      const booked_seats_count = allBookings.filter((b) => b.payment_status === "paid").length;
      const total_revenue = allBookings
        .filter((b) => b.payment_status === "paid")
        .reduce((sum, b) => sum + (b.amount || 0), 0);

      return { ...session, booked_seats_count, total_revenue };
    })
  );

  return enriched;
});
