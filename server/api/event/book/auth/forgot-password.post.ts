import { serverSupabaseServiceRole } from "#supabase/server";
import { sendPasswordResetEmail } from "~/server/utils/send-email";
import { enforceRateLimit } from "~/server/utils/rate-limiter";
import { randomBytes } from "crypto";

export default defineEventHandler(async (event) => {
  // 3 requests per 15 minutes per IP
  enforceRateLimit(event, "auth:forgot-password", 3, 15 * 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { email } = body;

  if (!email?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Email is required" });
  }

  const { data: member, error } = await client
    .from("event_members")
    .select("id, name, email, password")
    .eq("email", email.toLowerCase().trim())
    .maybeSingle();

  // Always return success to prevent email enumeration. We still log internally
  // so an operator debugging "didn't get the email" can tell whether the user
  // even has an account.
  if (error || !member || !member.password) {
    console.log(
      `[forgot-password] No-op for ${email}. found=${!!member} hasPassword=${!!member?.password} ` +
        `dbError="${error?.message || ""}"`,
    );
    return { success: true };
  }

  const resetToken = randomBytes(32).toString("hex");
  const tokenExpires = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

  const { error: updateErr } = await client
    .from("event_members")
    .update({
      reset_token: resetToken,
      reset_token_expires: tokenExpires,
    })
    .eq("id", member.id);

  if (updateErr) {
    console.error("[forgot-password] Failed to save reset token:", updateErr.message);
    throw createError({ statusCode: 500, statusMessage: "Could not process request. Please try again." });
  }

  const runtimeConfig = useRuntimeConfig();
  const siteUrl: string =
    (runtimeConfig.public as any).siteUrl ||
    getHeader(event, "origin") ||
    (() => {
      const ref = getHeader(event, "referer") || "";
      try { return new URL(ref).origin; } catch { return ""; }
    })() ||
    "https://transplify.com";

  const resetUrl = `${siteUrl}/event/book/forgot-password?reset_token=${resetToken}`;

  console.log(`[forgot-password] Sending reset email to ${member.email} — link: ${resetUrl}`);
  const result = await sendPasswordResetEmail(member.email, member.name, resetUrl);

  if (!result.success) {
    console.error(
      `[forgot-password] Email delivery failed for ${member.email}. ` +
        `code=${result.errorCode} responseCode=${result.errorResponseCode} ` +
        `response="${result.errorResponse}" rejected=${JSON.stringify(result.rejected)} ` +
        `error="${result.error}"`,
    );
    throw createError({
      statusCode: 502,
      statusMessage: "Failed to send reset email. Please try again later.",
    });
  }

  return { success: true };
});
