import { serverSupabaseClient, serverSupabaseServiceRole } from "#supabase/server";
import { sendPaymentConfirmationEmail } from "~/server/utils/send-email";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  // 10 booking submissions per minute per IP
  enforceRateLimit(event, "booking:create", 10, 60 * 1000);

  const client = await serverSupabaseClient(event);
  const serviceClient = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const {
    vehicle_name,
    estimated_fare,
    departure_date,
    departure_time,
    pickup_location,
    dropoff_location,
    return_date,
    return_time,
    number_of_vehicles,
  } = body;

  if (!vehicle_name || !departure_date || !departure_time || !pickup_location || !dropoff_location) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  const insertData: any = {
    vehicle_name,
    estimated_fare: estimated_fare || null,
    fare_min: body.fare_min || null,
    fare_max: body.fare_max || null,
    departure_date,
    departure_time,
    pickup_location,
    dropoff_location,
    return_date: return_date || null,
    return_time: return_time || null,
    number_of_vehicles: number_of_vehicles || 1,
    notes: body.notes || null,
    status: "awaiting_approval",
    user_id: body.user_id || null,
  };

  // Payment fields (from Paystack)
  if (body.payment_status) {
    insertData.payment_status = body.payment_status;
  }
  if (body.payment_reference) {
    insertData.payment_reference = body.payment_reference;
  }
  if (body.trip_code) {
    insertData.trip_code = body.trip_code;
  }

  const { data, error } = await serviceClient.from("bookings").insert(insertData).select().single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  // Send payment confirmation email if payment was made
  if (body.payment_status === "paid" && body.user_id && data) {
    try {
      const { data: { user } } = await serviceClient.auth.admin.getUserById(body.user_id);

      if (user?.email) {
        const fullName = user.user_metadata?.full_name || user.email.split("@")[0];
        await sendPaymentConfirmationEmail(user.email, fullName, {
          id: data.id,
          vehicle_name: data.vehicle_name,
          pickup_location: data.pickup_location,
          dropoff_location: data.dropoff_location,
          departure_date: data.departure_date,
          departure_time: data.departure_time,
          fare_max: data.fare_max || data.estimated_fare || 0,
          payment_reference: data.payment_reference,
          trip_code: data.trip_code,
        });
      }
    } catch (emailError) {
      // Log but don't fail the booking if email fails
      console.error("Failed to send payment confirmation email:", emailError);
    }
  }

  return data;
});
