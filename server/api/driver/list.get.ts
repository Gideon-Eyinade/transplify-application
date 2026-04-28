import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const password = query.password as string;
  const config = useRuntimeConfig();

  if (password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("drivers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data || [];
});
