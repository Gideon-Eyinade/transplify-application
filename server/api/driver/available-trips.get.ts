import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const driverId = query.driver_id as string;

  if (!driverId) {
    throw createError({ statusCode: 400, statusMessage: "Missing driver_id" });
  }

  const client = serverSupabaseServiceRole(event);

  // Get the driver's service types
  const { data: driver, error: driverError } = await client
    .from("drivers")
    .select("service_types")
    .eq("id", driverId)
    .single();

  if (driverError || !driver) {
    throw createError({ statusCode: 404, statusMessage: "Driver not found" });
  }

  // Get pending bookings matching driver's service types
  const { data: bookings, error: bookingsError } = await client
    .from("bookings")
    .select("*")
    .in("vehicle_name", driver.service_types)
    .eq("status", "pending")
    .eq("payment_status", "paid")
    .is("assigned_driver_id", null)
    .order("created_at", { ascending: false });

  if (bookingsError) {
    throw createError({ statusCode: 500, statusMessage: bookingsError.message });
  }

  // Get this driver's existing responses
  const bookingIds = (bookings || []).map((b: any) => b.id);
  let responses: any[] = [];
  if (bookingIds.length > 0) {
    const { data: resData } = await client
      .from("driver_responses")
      .select("*")
      .eq("driver_id", driverId)
      .in("booking_id", bookingIds);
    responses = resData || [];
  }

  // Map response status onto each booking
  const responseMap = new Map(responses.map((r: any) => [r.booking_id, r]));
  const enrichedBookings = (bookings || []).map((b: any) => ({
    ...b,
    my_response: responseMap.get(b.id) || null,
  }));

  return enrichedBookings;
});
