import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { adminId, session_id, seats_available, week_date, pickup_location, dropoff_location } = body;

  if (!adminId || !session_id) {
    throw createError({ statusCode: 400, statusMessage: "adminId and session_id are required" });
  }

  const { data: admin } = await client
    .from("event_admins")
    .select("id")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const updates: Record<string, unknown> = {};
  if (seats_available !== undefined) updates.seats_available = seats_available;
  if (week_date !== undefined) updates.week_date = week_date;
  if (pickup_location !== undefined) updates.pickup_location = pickup_location?.trim() || null;
  if (dropoff_location !== undefined) updates.dropoff_location = dropoff_location?.trim() || null;

  if (!Object.keys(updates).length) {
    throw createError({ statusCode: 400, statusMessage: "No fields to update" });
  }

  const { data: updated, error } = await client
    .from("event_booking_sessions")
    .update(updates)
    .eq("id", session_id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return updated;
});
