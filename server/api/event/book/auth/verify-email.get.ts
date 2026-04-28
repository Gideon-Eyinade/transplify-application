import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);
  const token = String(query.token || "").trim();

  if (!token) {
    throw createError({ statusCode: 400, statusMessage: "Verification token is required" });
  }

  const { data: member } = await client
    .from("event_members")
    .select("id, name, email, email_verified, verification_token, verification_token_expires")
    .eq("verification_token", token)
    .maybeSingle();

  if (!member) {
    throw createError({ statusCode: 400, statusMessage: "Invalid or expired verification link" });
  }

  if (member.email_verified) {
    return { success: true, alreadyVerified: true, name: member.name };
  }

  // Check expiry
  if (member.verification_token_expires) {
    const expires = new Date(member.verification_token_expires);
    if (expires < new Date()) {
      throw createError({ statusCode: 410, statusMessage: "Verification link has expired. Please request a new one." });
    }
  }

  // Mark verified and clear token
  const { error } = await client
    .from("event_members")
    .update({
      email_verified: true,
      verification_token: null,
      verification_token_expires: null,
    })
    .eq("id", member.id);

  if (error) {
    throw createError({ statusCode: 500, statusMessage: "Failed to verify email. Please try again." });
  }

  return { success: true, alreadyVerified: false, name: member.name };
});
