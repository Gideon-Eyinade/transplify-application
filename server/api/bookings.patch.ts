import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  if (body.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const { id, agreed_price, driver_name, driver_phone } = body;

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: "Missing id" });
  }

  const client = serverSupabaseServiceRole(event);
  const updates: Record<string, unknown> = {};

  if (agreed_price !== undefined) {
    updates.agreed_price = Number(agreed_price);
    updates.status = "approved";
  }

  if (driver_name !== undefined) updates.driver_name = driver_name;
  if (driver_phone !== undefined) updates.driver_phone = driver_phone;

  if (Object.keys(updates).length === 0) {
    throw createError({ statusCode: 400, statusMessage: "No fields to update" });
  }

  const { data, error } = await client
    .from("bookings")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
