import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { adminId, is_enabled } = body;

  if (!adminId || is_enabled === undefined) {
    throw createError({ statusCode: 400, statusMessage: "adminId and is_enabled are required" });
  }

  // Validate admin
  const { data: admin } = await client
    .from("event_admins")
    .select("*")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  // Update wallet is_enabled
  const { data: updatedWallet, error } = await client
    .from("event_wallets")
    .update({ is_enabled })
    .eq("admin_id", adminId)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return updatedWallet;
});
