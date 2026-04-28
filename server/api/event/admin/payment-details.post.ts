import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { adminId, bank_name, account_number, account_name } = body;

  if (!adminId) {
    throw createError({ statusCode: 400, statusMessage: "adminId is required" });
  }

  if (!bank_name?.trim() || !account_number?.trim() || !account_name?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Bank name, account number, and account name are required" });
  }

  const { data: admin } = await client
    .from("event_admins")
    .select("id")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const { data: updated, error } = await client
    .from("event_admins")
    .update({
      bank_name: bank_name.trim(),
      account_number: account_number.trim(),
      account_name: account_name.trim(),
    })
    .eq("id", adminId)
    .select("bank_name, account_number, account_name")
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return updated;
});
