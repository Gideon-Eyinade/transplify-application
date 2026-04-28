import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  // 5 login attempts per 15 minutes per IP
  enforceRateLimit(event, "auth:event-login", 5, 15 * 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { email, password } = body;

  if (!email?.trim() || !password) {
    throw createError({ statusCode: 400, statusMessage: "Email and password are required" });
  }

  // Try to fetch with email_verified. If the column doesn't exist (migration
  // not run), fall back to the base columns.
  const primary = await client
    .from("event_members")
    .select("id, name, phone, email, password, email_verified")
    .eq("email", email.toLowerCase().trim())
    .maybeSingle();

  type MemberRow = {
    id: string;
    name: string;
    phone: string;
    email: string;
    password: string | null;
    email_verified?: boolean | null;
  };

  let member: MemberRow | null = primary.data as MemberRow | null;

  if (primary.error && /could not find the .* column|schema cache/i.test(primary.error.message || "")) {
    const fallback = await client
      .from("event_members")
      .select("id, name, phone, email, password")
      .eq("email", email.toLowerCase().trim())
      .maybeSingle();
    member = fallback.data as MemberRow | null;
  }

  if (!member) {
    throw createError({ statusCode: 401, statusMessage: "Invalid email or password" });
  }

  // Accounts created via unified/Supabase login have no password and must log
  // in through the "Use This Account" flow instead.
  if (!member.password) {
    throw createError({
      statusCode: 401,
      statusMessage: "This account uses your Transplify login. Sign in with Transplify, then click 'Use This Account'.",
    });
  }

  if (member.password !== password) {
    throw createError({ statusCode: 401, statusMessage: "Invalid email or password" });
  }

  // email_verified === false means the user registered but hasn't clicked the link yet.
  // null/undefined = legacy or linked account — let them through.
  if (member.email_verified === false) {
    throw createError({ statusCode: 403, statusMessage: "EMAIL_NOT_VERIFIED" });
  }

  return { id: member.id, name: member.name, phone: member.phone, email: member.email, email_verified: true };
});
