import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";
import { sendVerificationEmail } from "~/server/utils/send-email";
import { randomBytes } from "crypto";

export default defineEventHandler(async (event) => {
  // 3 registration attempts per 15 minutes per IP
  enforceRateLimit(event, "auth:event-register", 3, 15 * 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { name, phone, email, password } = body;

  if (!name?.trim() || !phone?.trim() || !email?.trim() || !password) {
    throw createError({ statusCode: 400, statusMessage: "All fields are required" });
  }
  if (password.length < 6) {
    throw createError({ statusCode: 400, statusMessage: "Password must be at least 6 characters" });
  }

  const { data: existingEmail } = await client
    .from("event_members")
    .select("id")
    .eq("email", email.toLowerCase().trim())
    .maybeSingle();

  if (existingEmail) {
    throw createError({ statusCode: 409, statusMessage: "An account with this email already exists" });
  }

  const { data: existingPhone } = await client
    .from("event_members")
    .select("id")
    .eq("phone", phone.trim())
    .maybeSingle();

  if (existingPhone) {
    throw createError({ statusCode: 409, statusMessage: "An account with this phone number already exists" });
  }

  // Generate a secure verification token (hex, 48 chars)
  const verificationToken = randomBytes(24).toString("hex");
  const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  // Insert with verification columns. If the migration hasn't been run yet,
  // the insert fails with "Could not find the 'email_verified' column" — in
  // that case, fall back to inserting without those columns.
  let member: { id: string; name: string; phone: string; email: string } | null = null;
  let verificationEnabled = true;

  const primary = await client
    .from("event_members")
    .insert({
      name: name.trim(),
      phone: phone.trim(),
      email: email.toLowerCase().trim(),
      password,
      email_verified: false,
      verification_token: verificationToken,
      verification_token_expires: tokenExpires,
    })
    .select("id, name, phone, email")
    .single();

  if (primary.error) {
    const msg = primary.error.message || "";
    const missingColumn = /could not find the .* column|schema cache/i.test(msg);
    if (!missingColumn) {
      throw createError({ statusCode: 500, statusMessage: msg });
    }
    // Fallback: insert without verification columns
    verificationEnabled = false;
    const fallback = await client
      .from("event_members")
      .insert({
        name: name.trim(),
        phone: phone.trim(),
        email: email.toLowerCase().trim(),
        password,
      })
      .select("id, name, phone, email")
      .single();
    if (fallback.error) {
      throw createError({ statusCode: 500, statusMessage: fallback.error.message });
    }
    member = fallback.data;
  } else {
    member = primary.data;
  }

  await client.from("event_member_wallets").insert({ member_id: member!.id, balance: 0 });

  let emailSent = false;
  if (verificationEnabled) {
    const runtimeConfig = useRuntimeConfig();
    // Use the explicit site URL env var first, then fall back to request headers
    const siteUrl: string =
      (runtimeConfig.public as any).siteUrl ||
      getHeader(event, "origin") ||
      (() => {
        const ref = getHeader(event, "referer") || "";
        try { return new URL(ref).origin; } catch { return ""; }
      })() ||
      "https://transplify.com";

    const verifyUrl = `${siteUrl}/event/book/login?verify_token=${verificationToken}`;

    console.log(`[register] Sending verification email to ${member!.email} — link: ${verifyUrl}`);
    const result = await sendVerificationEmail(member!.email, member!.name, verifyUrl);
    emailSent = result.success;

    if (!result.success) {
      console.error(
        `[register] Verification email failed for ${member!.email}. ` +
          `code=${result.errorCode} responseCode=${result.errorResponseCode} ` +
          `response="${result.errorResponse}" rejected=${JSON.stringify(result.rejected)} ` +
          `error="${result.error}"`,
      );
    }
  }

  return {
    ...member,
    email_verification_pending: verificationEnabled,
    email_sent: emailSent,
  };
});
