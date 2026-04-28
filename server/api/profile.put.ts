import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { user_id, full_name, phone } = body;

  if (!user_id) {
    throw createError({ statusCode: 400, statusMessage: "Missing user_id" });
  }

  const client = serverSupabaseServiceRole(event);

  // Update auth user metadata
  const { error: authError } = await client.auth.admin.updateUserById(user_id, {
    user_metadata: {
      full_name: full_name || undefined,
      phone: phone || undefined,
    },
  });

  if (authError) {
    throw createError({ statusCode: 500, statusMessage: authError.message });
  }

  return { success: true };
});
