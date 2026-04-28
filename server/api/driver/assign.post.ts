import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { booking_id, driver_id, agreed_price, password } = body;

  const config = useRuntimeConfig();
  if (password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  if (!booking_id || !driver_id) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("bookings")
    .update({
      assigned_driver_id: driver_id,
      agreed_price: agreed_price || null,
      status: "confirmed",
    })
    .eq("id", booking_id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
