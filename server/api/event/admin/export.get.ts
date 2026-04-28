import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);

  const adminId = query.adminId as string;
  const sessionId = query.session_id as string;

  if (!adminId || !sessionId) {
    throw createError({ statusCode: 400, statusMessage: "adminId and session_id are required" });
  }

  // Validate admin
  const { data: admin } = await client
    .from("event_admins")
    .select("*")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  // Get all bookings for this session
  const { data: bookings, error } = await client
    .from("event_bookings")
    .select("*")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  const allBookings = bookings || [];

  // Generate CSV
  const csvHeader = "Name,Phone,Email,Seat,Payment Status,Time Booked";
  const csvRows = allBookings.map((b) => {
    const name = `"${(b.user_name || "").replace(/"/g, '""')}"`;
    const phone = `"${(b.user_phone || "").replace(/"/g, '""')}"`;
    const email = `"${(b.user_email || "").replace(/"/g, '""')}"`;
    const seat = b.seat_number ?? "";
    const paymentStatus = `"${(b.payment_status || "").replace(/"/g, '""')}"`;
    const timeBooked = b.created_at ? new Date(b.created_at).toISOString() : "";
    return `${name},${phone},${email},${seat},${paymentStatus},${timeBooked}`;
  });

  const csvString = [csvHeader, ...csvRows].join("\n");

  setResponseHeader(event, "Content-Type", "text/csv");
  setResponseHeader(event, "Content-Disposition", `attachment; filename="bookings-session-${sessionId}.csv"`);

  return csvString;
});
