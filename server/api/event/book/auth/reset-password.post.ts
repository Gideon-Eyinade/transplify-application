import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  enforceRateLimit(event, "auth:reset-password", 5, 15 * 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { token, password } = body;

  if (!token?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Reset token is required" });
  }
  if (!password || password.length < 6) {
    throw createError({ statusCode: 400, statusMessage: "Password must be at least 6 characters" });
  }

  const { data: member, error } = await client
    .from("event_members")
    .select("id, name, email, reset_token, reset_token_expires")
    .eq("reset_token", token.trim())
    .maybeSingle();

  if (error || !member) {
    throw createError({ statusCode: 400, statusMessage: "Invalid or expired reset link" });
  }

  if (!member.reset_token_expires || new Date(member.reset_token_expires) < new Date()) {
    throw createError({ statusCode: 410, statusMessage: "This reset link has expired. Please request a new one." });
  }

  const { error: updateErr } = await client
    .from("event_members")
    .update({
      password,
      reset_token: null,
      reset_token_expires: null,
    })
    .eq("id", member.id);

  if (updateErr) {
    console.error("[reset-password] Failed to update password:", updateErr.message);
    throw createError({ statusCode: 500, statusMessage: "Failed to reset password. Please try again." });
  }

  return { success: true, name: member.name, email: member.email };
});
