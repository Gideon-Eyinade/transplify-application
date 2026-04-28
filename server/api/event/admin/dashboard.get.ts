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

  const busId = admin.bus_id;

  if (!busId) {
    return {
      totalBookings: 0,
      seatsFilled: 0,
      revenue: 0,
      seatsRemaining: 0,
      revenueBySession: [],
      bookingsBySession: [],
      statusBreakdown: { paid: 0, pending: 0, failed: 0 },
    };
  }

  // Get all sessions for this bus
  const { data: sessions } = await client
    .from("event_booking_sessions")
    .select("id, session_key, seats_available, week_date")
    .eq("bus_id", busId)
    .order("created_at", { ascending: true });

  if (!sessions?.length) {
    return {
      totalBookings: 0,
      seatsFilled: 0,
      revenue: 0,
      seatsRemaining: 0,
      revenueBySession: [],
      bookingsBySession: [],
      statusBreakdown: { paid: 0, pending: 0, failed: 0 },
    };
  }

  const sessionIds = sessions.map((s) => s.id);

  // Get all bookings across all sessions
  const { data: allBookings } = await client
    .from("event_bookings")
    .select("id, session_id, payment_status, amount")
    .in("session_id", sessionIds);

  const bookings = allBookings || [];

  // Aggregate totals
  const paidBookings = bookings.filter((b) => b.payment_status === "paid");
  const pendingBookings = bookings.filter((b) => b.payment_status === "pending");
  const failedBookings = bookings.filter((b) => b.payment_status === "failed");

  const totalBookings = bookings.length;
  const seatsFilled = paidBookings.length;
  const revenue = paidBookings.reduce((sum, b) => sum + (b.amount || 0), 0);

  // Per-session aggregates for charts
  const sessionMap: Record<string, { key: string; paid: number; pending: number; revenue: number; available: number }> = {};
  sessions.forEach((s) => {
    sessionMap[s.id] = { key: s.session_key, paid: 0, pending: 0, revenue: 0, available: s.seats_available };
  });

  bookings.forEach((b) => {
    if (!sessionMap[b.session_id]) return;
    if (b.payment_status === "paid") {
      sessionMap[b.session_id].paid += 1;
      sessionMap[b.session_id].revenue += b.amount || 0;
    } else if (b.payment_status === "pending") {
      sessionMap[b.session_id].pending += 1;
    }
  });

  const sessionList = Object.values(sessionMap);

  return {
    totalBookings,
    seatsFilled,
    revenue,
    seatsRemaining: sessions.reduce((sum, s) => sum + s.seats_available, 0) - seatsFilled,
    revenueBySession: sessionList.map((s) => ({ key: s.key, revenue: s.revenue })),
    bookingsBySession: sessionList.map((s) => ({
      key: s.key,
      paid: s.paid,
      pending: s.pending,
      available: s.available - s.paid,
    })),
    statusBreakdown: {
      paid: paidBookings.length,
      pending: pendingBookings.length,
      failed: failedBookings.length,
    },
  };
});
