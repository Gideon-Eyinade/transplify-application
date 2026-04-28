import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("event_members")
    .select("id, name, email, phone, email_verified, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return (data || []).map((m: any) => ({
    id: m.id,
    name: m.name,
    email: m.email,
    phone: m.phone,
    email_verified: m.email_verified ?? true,
    created_at: m.created_at,
  }));
});
