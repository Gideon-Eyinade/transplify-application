import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  if (body.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const { id } = body;

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: "Missing id" });
  }

  const client = serverSupabaseServiceRole(event);

  const { error } = await client.from("drivers").delete().eq("id", id);

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return { success: true };
});
