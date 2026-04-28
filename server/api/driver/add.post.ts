import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  if (body.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const { full_name, email, phone, service_types, vehicle_description, vehicle_plate } = body;

  if (!full_name || !phone) {
    throw createError({ statusCode: 400, statusMessage: "Full name and phone number are required" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("drivers")
    .insert({
      full_name,
      email: email || null,
      phone: phone || null,
      service_types: service_types || [],
      vehicle_description: vehicle_description || null,
      vehicle_plate: vehicle_plate || null,
      is_active: true,
    })
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
