import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { booking_id, driver_id, status, proposed_price, driver_note } = body;

  if (!booking_id || !driver_id || !status) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  if (!["accepted", "declined", "counter_offer"].includes(status)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid status" });
  }

  if (status === "counter_offer" && !proposed_price) {
    throw createError({ statusCode: 400, statusMessage: "Proposed price required for counter offer" });
  }

  const client = serverSupabaseServiceRole(event);

  if (status === "accepted") {
    // Check if another driver has already accepted this booking
    const { data: existingAccepted } = await client
      .from("driver_responses")
      .select("id, driver_id")
      .eq("booking_id", booking_id)
      .eq("status", "accepted")
      .neq("driver_id", driver_id)
      .maybeSingle();

    if (existingAccepted) {
      throw createError({ statusCode: 409, statusMessage: "This trip has already been accepted by another driver" });
    }

    // Also check booking is still pending
    const { data: booking } = await client
      .from("bookings")
      .select("status, fare_min, estimated_fare")
      .eq("id", booking_id)
      .single();

    if (!booking || booking.status !== "pending") {
      throw createError({ statusCode: 409, statusMessage: "This trip is no longer available" });
    }

    // Upsert driver response
    await client
      .from("driver_responses")
      .upsert(
        {
          booking_id,
          driver_id,
          status: "accepted",
          proposed_price: null,
          driver_note: driver_note || null,
          responded_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "booking_id,driver_id" }
      );

    // Auto-confirm the booking
    const agreedPrice = booking.fare_min || booking.estimated_fare || null;
    const { data, error } = await client
      .from("bookings")
      .update({
        assigned_driver_id: driver_id,
        agreed_price: agreedPrice,
        status: "confirmed",
      })
      .eq("id", booking_id)
      .eq("status", "pending")
      .select()
      .single();

    if (error) {
      throw createError({ statusCode: 500, statusMessage: error.message });
    }

    return data;
  }

  // For declined / counter_offer — just upsert the response
  const { data, error } = await client
    .from("driver_responses")
    .upsert(
      {
        booking_id,
        driver_id,
        status,
        proposed_price: proposed_price || null,
        driver_note: driver_note || null,
        responded_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "booking_id,driver_id" }
    )
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
