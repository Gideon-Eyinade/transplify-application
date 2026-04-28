import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { email, password, full_name, phone, service_types, vehicle_plate, vehicle_description } = body;

  if (!email || !password || !full_name || !service_types?.length) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw createError({ statusCode: 500, statusMessage: "Supabase configuration missing" });
  }

  const client = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Create auth user — email_confirm: false sends a verification email to the driver
  const { data: authData, error: authError } = await client.auth.admin.createUser({
    email,
    password,
    email_confirm: false,
    user_metadata: { full_name, role: "driver" },
  });

  if (authError) {
    throw createError({ statusCode: 400, statusMessage: authError.message });
  }

  // Create driver profile
  const { data, error } = await client
    .from("drivers")
    .insert({
      user_id: authData.user.id,
      full_name,
      email,
      phone: phone || null,
      service_types,
      vehicle_plate: vehicle_plate || null,
      vehicle_description: vehicle_description || null,
    })
    .select()
    .single();

  if (error) {
    // Cleanup auth user if driver insert fails
    await client.auth.admin.deleteUser(authData.user.id);
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
