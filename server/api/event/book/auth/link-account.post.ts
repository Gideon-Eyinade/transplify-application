/**
 * Unified Account Access — Feature 8
 *
 * Accepts a Supabase access token from a logged-in charter user,
 * verifies it, then either finds or creates an event_member record
 * linked by email so they can access the event system without re-registering.
 *
 * Required Supabase migration (run once):
 *   ALTER TABLE event_members
 *     ADD COLUMN IF NOT EXISTS auth_user_id TEXT UNIQUE;
 */
import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  enforceRateLimit(event, "auth:link-account", 10, 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { access_token } = body;

  if (!access_token) {
    throw createError({ statusCode: 400, statusMessage: "access_token is required" });
  }

  // Verify the Supabase JWT against the project
  const { data: { user }, error: authError } = await client.auth.getUser(access_token);

  if (authError || !user) {
    throw createError({ statusCode: 401, statusMessage: "Invalid or expired session. Please log in again." });
  }

  const email = user.email?.toLowerCase().trim();
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Transplify User";
  const phone = user.user_metadata?.phone_number || "";

  if (!email) {
    throw createError({ statusCode: 400, statusMessage: "Your Transplify account does not have an email address." });
  }

  const isMissingColumnError = (msg: string) =>
    /could not find the .* column|schema cache/i.test(msg || "");

  // Try to find an existing event_member by auth_user_id; if that column
  // doesn't exist yet, skip straight to email lookup.
  let member: { id: string; name: string; phone: string; email: string } | null = null;

  const byAuthIdRes = await client
    .from("event_members")
    .select("id, name, phone, email")
    .eq("auth_user_id", user.id)
    .maybeSingle();

  if (byAuthIdRes.data) {
    member = byAuthIdRes.data;
  } else if (byAuthIdRes.error && !isMissingColumnError(byAuthIdRes.error.message)) {
    // A real error, not the column-missing case — surface it
    throw createError({ statusCode: 500, statusMessage: byAuthIdRes.error.message });
  }

  if (!member) {
    const { data: byEmail } = await client
      .from("event_members")
      .select("id, name, phone, email")
      .eq("email", email)
      .maybeSingle();

    if (byEmail) {
      // Best-effort link attempt — succeeds when auth_user_id/email_verified exist,
      // silently no-ops when they don't.
      await client
        .from("event_members")
        .update({ auth_user_id: user.id, email_verified: true })
        .eq("id", byEmail.id);
      member = byEmail;
    }
  }

  if (!member) {
    // Create a new event_member. Try with the extended columns first; fall back
    // to a minimal insert if the migration hasn't been run.
    const primary = await client
      .from("event_members")
      .insert({
        name,
        phone,
        email,
        password: "",
        auth_user_id: user.id,
        email_verified: true,
      })
      .select("id, name, phone, email")
      .single();

    if (primary.error) {
      if (!isMissingColumnError(primary.error.message)) {
        throw createError({ statusCode: 500, statusMessage: primary.error.message });
      }
      const fallback = await client
        .from("event_members")
        .insert({ name, phone, email, password: "" })
        .select("id, name, phone, email")
        .single();
      if (fallback.error) {
        throw createError({ statusCode: 500, statusMessage: fallback.error.message });
      }
      member = fallback.data;
    } else {
      member = primary.data;
    }

    await client
      .from("event_member_wallets")
      .insert({ member_id: member!.id, balance: 0 });
  }

  return { id: member!.id, name: member!.name, phone: member!.phone, email: member!.email };
});
