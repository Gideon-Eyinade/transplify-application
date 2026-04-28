import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { email, password } = body;

  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: "Email and password are required" });
  }

  const { data: admin, error } = await client
    .from("event_admins")
    .select("id, name, email, bus_id, role, password")
    .eq("email", email)
    .single();

  if (error || !admin || admin.password !== password) {
    throw createError({ statusCode: 401, statusMessage: "Invalid email or password" });
  }

  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    bus_id: admin.bus_id,
    role: admin.role,
  };
});
