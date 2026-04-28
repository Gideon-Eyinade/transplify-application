import { serverSupabaseServiceRole, serverSupabaseUser } from "#supabase/server";
import { sendPaymentConfirmationEmail } from "~/server/utils/send-email";

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event);
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Not authenticated" });
  }

  const body = await readBody(event);
  const { booking_id, payment_reference } = body;

  if (!booking_id || !payment_reference) {
    throw createError({ statusCode: 400, statusMessage: "Missing booking_id or payment_reference" });
  }

  const client = serverSupabaseServiceRole(event);

  // Verify the booking belongs to this user
  const { data: existing, error: fetchError } = await client
    .from("bookings")
    .select("id")
    .eq("id", booking_id)
    .eq("user_id", user.id)
    .single();

  if (fetchError || !existing) {
    throw createError({ statusCode: 404, statusMessage: "Booking not found" });
  }

  const { data, error } = await client
    .from("bookings")
    .update({ payment_status: "paid", payment_reference, status: "confirmed" })
    .eq("id", booking_id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  // Send payment confirmation email
  if (data && user.email) {
    try {
      const fullName = user.user_metadata?.full_name || user.user_metadata?.name || user.email.split("@")[0];
      const amountPaid = data.agreed_price ? Math.round(data.agreed_price * 1.2) : (data.fare_max || data.estimated_fare || 0);
      await sendPaymentConfirmationEmail(user.email, fullName, {
        id: data.id,
        vehicle_name: data.vehicle_name,
        pickup_location: data.pickup_location,
        dropoff_location: data.dropoff_location,
        departure_date: data.departure_date,
        departure_time: data.departure_time,
        fare_max: amountPaid,
        payment_reference: data.payment_reference,
        trip_code: data.trip_code || "",
      });
    } catch (emailError) {
      console.error("Failed to send payment confirmation email:", emailError);
    }
  }

  return data;
});
