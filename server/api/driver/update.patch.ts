import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  if (body.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const { id, full_name, email, phone, service_types, vehicle_description, vehicle_plate, is_active } = body;

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: "Missing id" });
  }
  if (!full_name || !phone) {
    throw createError({ statusCode: 400, statusMessage: "Full name and phone are required" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("drivers")
    .update({
      full_name,
      email: email || null,
      phone,
      service_types: service_types || [],
      vehicle_description: vehicle_description || null,
      vehicle_plate: vehicle_plate || null,
      is_active: is_active !== undefined ? is_active : true,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
