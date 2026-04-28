import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { session_key } = body;

  if (!session_key) {
    throw createError({ statusCode: 400, statusMessage: "session_key is required" });
  }

  // Find the session by key
  const { data: session, error } = await client
    .from("event_booking_sessions")
    .select("*, bus:event_buses(*)")
    .eq("session_key", session_key)
    .single();

  if (error || !session) {
    throw createError({ statusCode: 404, statusMessage: "Invalid or closed session" });
  }

  if (!session.is_open) {
    throw createError({ statusCode: 404, statusMessage: "Invalid or closed session" });
  }

  // Count PAID and SUBSCRIBED bookings as taken
  const { data: bookings } = await client
    .from("event_bookings")
    .select("seat_number, payment_status")
    .eq("session_id", session.id)
    .in("payment_status", ["paid", "subscribed"]);

  const allBookings = bookings || [];
  const bookedSeatNumbers = allBookings.map((b) => b.seat_number);
  const seatsTaken = allBookings.length;
  const paidSeats = allBookings.filter((b) => b.payment_status === "paid").length;

  // Destructure bus out of session for a clean response
  const { bus, ...sessionData } = session;

  return {
    session: sessionData,
    bus: bus || null,
    booked_seat_numbers: bookedSeatNumbers,
    seats_available: session.seats_available,
    seats_taken: seatsTaken,
    paid_seats: paidSeats,
  };
});
