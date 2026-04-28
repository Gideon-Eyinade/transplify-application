import { serverSupabaseServiceRole } from "#supabase/server";
import { sendVerificationEmail } from "~/server/utils/send-email";
import { enforceRateLimit } from "~/server/utils/rate-limiter";
import { randomBytes } from "crypto";

export default defineEventHandler(async (event) => {
  // 2 resend requests per 10 minutes per IP
  enforceRateLimit(event, "auth:resend-verify", 2, 10 * 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { email } = body;

  if (!email?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Email is required" });
  }

  const primary = await client
    .from("event_members")
    .select("id, name, email, email_verified")
    .eq("email", email.toLowerCase().trim())
    .maybeSingle();

  // If the verification columns don't exist yet, pretend success — no-op.
  if (primary.error && /could not find the .* column|schema cache/i.test(primary.error.message || "")) {
    return { success: true };
  }

  const member = primary.data;
  // Return success even if member not found — prevents email enumeration
  if (!member || member.email_verified) {
    return { success: true };
  }

  const verificationToken = randomBytes(24).toString("hex");
  const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const { error: updateErr } = await client
    .from("event_members")
    .update({
      verification_token: verificationToken,
      verification_token_expires: tokenExpires,
    })
    .eq("id", member.id);

  if (updateErr && /could not find the .* column|schema cache/i.test(updateErr.message || "")) {
    return { success: true };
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
  const verifyUrl = `${siteUrl}/event/book/login?verify_token=${verificationToken}`;

  console.log(`[resend-verification] Sending verification email to ${member.email} — link: ${verifyUrl}`);
  const result = await sendVerificationEmail(member.email, member.name, verifyUrl);

  if (!result.success) {
    console.error(
      `[resend-verification] Email delivery failed for ${member.email}. ` +
        `code=${result.errorCode} responseCode=${result.errorResponseCode} ` +
        `response="${result.errorResponse}" rejected=${JSON.stringify(result.rejected)} ` +
        `error="${result.error}"`,
    );
    throw createError({ statusCode: 502, statusMessage: "Failed to send verification email. Please try again later." });
  }

  return { success: true };
});
