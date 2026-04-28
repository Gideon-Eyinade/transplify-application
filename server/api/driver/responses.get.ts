import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const bookingId = query.booking_id as string;
  const password = query.password as string;

  // Allow access either with admin password or booking_id (for customer view)
  const config = useRuntimeConfig();
  const isAdmin = password === config.adminPassword;

  const client = serverSupabaseServiceRole(event);

  if (bookingId) {
    // Get responses for a specific booking
    const { data, error } = await client
      .from("driver_responses")
      .select("*, drivers(full_name, phone, vehicle_plate, vehicle_description)")
      .eq("booking_id", bookingId)
      .order("responded_at", { ascending: false });

    if (error) {
      throw createError({ statusCode: 500, statusMessage: error.message });
    }

    return data || [];
  }

  if (isAdmin) {
    // Admin: get all responses with driver and booking info
    const { data, error } = await client
      .from("driver_responses")
      .select("*, drivers(full_name, phone, email, vehicle_plate), bookings(vehicle_name, pickup_location, dropoff_location, departure_date, status, estimated_fare, fare_min, fare_max)")
      .order("responded_at", { ascending: false })
      .limit(100);

    if (error) {
      throw createError({ statusCode: 500, statusMessage: error.message });
    }

    return data || [];
  }

  throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
});
