import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { session_id, user_name, user_phone, user_email, seat_number, paystack_reference } = body;

  if (!session_id || !user_name || !user_phone || seat_number === undefined) {
    throw createError({ statusCode: 400, statusMessage: "session_id, user_name, user_phone, and seat_number are required" });
  }

  // Validate session exists and is open
  const { data: session, error: sessionError } = await client
    .from("event_booking_sessions")
    .select("*")
    .eq("id", session_id)
    .single();

  if (sessionError || !session) {
    throw createError({ statusCode: 404, statusMessage: "Session not found" });
  }

  if (!session.is_open) {
    throw createError({ statusCode: 400, statusMessage: "This booking session is closed" });
  }

  // Check if seat_number is already taken (exclude failed bookings)
  const { data: existingSeat } = await client
    .from("event_bookings")
    .select("id")
    .eq("session_id", session_id)
    .eq("seat_number", seat_number)
    .neq("payment_status", "failed")
    .single();

  if (existingSeat) {
    throw createError({ statusCode: 409, statusMessage: "This seat is already taken" });
  }

  // Check seats_available > current bookings count
  const { data: currentBookings } = await client
    .from("event_bookings")
    .select("id")
    .eq("session_id", session_id)
    .neq("payment_status", "failed");

  const currentCount = currentBookings?.length || 0;

  if (currentCount >= session.seats_available) {
    throw createError({ statusCode: 400, statusMessage: "No seats available for this session" });
  }

  // Insert booking
  const insertData: Record<string, unknown> = {
    session_id,
    user_name,
    user_phone,
    seat_number,
    amount: session.amount_per_seat,
    payment_status: "pending",
  };

  if (user_email) insertData.user_email = user_email;
  if (paystack_reference) insertData.paystack_reference = paystack_reference;

  const { data: newBooking, error: insertError } = await client
    .from("event_bookings")
    .insert(insertData)
    .select()
    .single();

  if (insertError) {
    throw createError({ statusCode: 500, statusMessage: insertError.message });
  }

  return newBooking;
});
