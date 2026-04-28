import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { adminId, session_id, is_open } = body;

  if (!adminId || session_id === undefined || is_open === undefined) {
    throw createError({ statusCode: 400, statusMessage: "adminId, session_id, and is_open are required" });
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

  const { data: updatedSession, error } = await client
    .from("event_booking_sessions")
    .update({ is_open })
    .eq("id", session_id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return updatedSession;
});
