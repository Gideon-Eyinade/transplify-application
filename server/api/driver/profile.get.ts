import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const userId = query.user_id as string;

  if (!userId) {
    throw createError({ statusCode: 400, statusMessage: "Missing user_id" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("drivers")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) {
    throw createError({ statusCode: 404, statusMessage: "Driver profile not found" });
  }

  return data;
});
