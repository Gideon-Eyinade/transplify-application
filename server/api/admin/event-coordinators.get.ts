import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("event_admins")
    .select("id, name, email, bus_id, role, created_at, bus:event_buses(name)")
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return (data || []).map((a: any) => ({
    id: a.id,
    name: a.name,
    email: a.email,
    bus_id: a.bus_id,
    bus_name: a.bus?.name ?? "—",
    role: a.role,
    created_at: a.created_at,
  }));
});
