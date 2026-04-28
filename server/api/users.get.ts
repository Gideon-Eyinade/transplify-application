import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const config = useRuntimeConfig();

  if (query.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client.auth.admin.listUsers();

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to list users. Make sure SUPABASE_SERVICE_KEY is set in .env",
    });
  }

  const users = (data?.users || []).map((user: any) => ({
    id: user.id,
    email: user.email || "-",
    full_name: user.user_metadata?.full_name || user.user_metadata?.name || "-",
    phone: user.phone || user.user_metadata?.phone || "-",
    provider: user.app_metadata?.provider || "email",
    created_at: user.created_at,
  }));

  return users;
});
