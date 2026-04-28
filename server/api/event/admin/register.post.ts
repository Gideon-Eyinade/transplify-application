import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { name, email, password } = body;

  if (!name || !email || !password) {
    throw createError({ statusCode: 400, statusMessage: "Name, email and password are required" });
  }

  if (password.length < 6) {
    throw createError({ statusCode: 400, statusMessage: "Password must be at least 6 characters" });
  }

  // Check email not already taken
  const { data: existing } = await client
    .from("event_admins")
    .select("id")
    .eq("email", email)
    .single();

  if (existing) {
    throw createError({ statusCode: 409, statusMessage: "An account with this email already exists" });
  }

  const { data: admin, error } = await client
    .from("event_admins")
    .insert({ name: name.trim(), email: email.trim().toLowerCase(), password, role: "admin" })
    .select("id, name, email, bus_id, role")
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return admin;
});
