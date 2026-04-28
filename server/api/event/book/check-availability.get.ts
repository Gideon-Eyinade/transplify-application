import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);
  const sessionId = String(query.sessionId ?? "");
  const rawSeats = String(query.seatNumbers ?? "");
  const requestedSeats = rawSeats
    .split(",")
    .map(Number)
    .filter((n) => !isNaN(n) && n > 0);

  if (!sessionId || !requestedSeats.length) {
    throw createError({ statusCode: 400, statusMessage: "sessionId and seatNumbers are required" });
  }

  const { data: session } = await client
    .from("event_booking_sessions")
    .select("seats_available, is_open")
    .eq("id", sessionId)
    .single();

  if (!session) throw createError({ statusCode: 404, statusMessage: "Session not found" });
  if (!session.is_open) throw createError({ statusCode: 400, statusMessage: "This booking session is closed" });

  // Count all confirmed bookings (paid + subscribed) for capacity check
  const { data: confirmedBookings } = await client
    .from("event_bookings")
    .select("seat_number")
    .eq("session_id", sessionId)
    .in("payment_status", ["paid", "subscribed"]);

  const bookedSeatNums: number[] = (confirmedBookings ?? []).map((b: any) => b.seat_number);
  const takenSeats = requestedSeats.filter((s) => bookedSeatNums.includes(s));
  const currentBookedCount = bookedSeatNums.length;
  const availableCount = Math.max(0, session.seats_available - currentBookedCount);

  // Check if any requested seats are taken OR if total capacity exceeded
  if (takenSeats.length > 0 || requestedSeats.length > availableCount) {
    console.warn(
      `[availability-check] Overbooking attempt blocked. sessionId=${sessionId} ` +
        `requestedSeats=${requestedSeats.join(",")} takenSeats=${takenSeats.join(",")} ` +
        `availableCount=${availableCount}`,
    );
    return {
      available: false,
      takenSeats,
      availableCount,
      bookedSeatNumbers: bookedSeatNums,
    };
  }

  return {
    available: true,
    takenSeats: [],
    availableCount,
    bookedSeatNumbers: bookedSeatNums,
  };
});
