import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  if (body.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const {
    vehicle_name,
    departure_date,
    departure_time,
    pickup_location,
    dropoff_location,
    return_date,
    return_time,
    number_of_vehicles,
    agreed_price,
    notes,
    customer_name,
    customer_phone,
    payment_status,
    trip_code,
  } = body;

  if (!vehicle_name || !departure_date || !departure_time || !pickup_location || !dropoff_location) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  const client = serverSupabaseServiceRole(event);

  const insertData: any = {
    vehicle_name,
    departure_date,
    departure_time,
    pickup_location,
    dropoff_location,
    return_date,
    return_time,
    number_of_vehicles: number_of_vehicles || 1,
    status: agreed_price ? "approved" : "awaiting_approval",
    payment_status: payment_status || "pending",
    trip_code: trip_code || null,
    notes: notes || null,
    customer_name: customer_name || null,
    customer_phone: customer_phone || null,
  };

  if (agreed_price) {
    insertData.agreed_price = agreed_price;
  }

  const { data, error } = await client
    .from("bookings")
    .insert(insertData)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
