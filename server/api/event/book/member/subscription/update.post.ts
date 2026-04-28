import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { memberId, subscription_id, action } = body;

  if (!memberId || !subscription_id || !action) {
    throw createError({ statusCode: 400, statusMessage: "memberId, subscription_id, and action are required" });
  }

  const validActions = ["pause", "resume", "cancel"];
  if (!validActions.includes(action)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid action. Use pause, resume, or cancel" });
  }

  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const { data: sub } = await client
    .from("event_member_subscriptions")
    .select("id, member_id, status, bus_id, next_billing_date")
    .eq("id", subscription_id)
    .single();

  if (!sub || sub.member_id !== memberId) {
    throw createError({ statusCode: 403, statusMessage: "Forbidden" });
  }

  // Block pause or cancel if next trip is within 72 hours
  if ((action === "pause" || action === "cancel") && sub.next_billing_date) {
    const tripDate = new Date(sub.next_billing_date);
    const now = new Date();
    const hoursUntilTrip = (tripDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    if (hoursUntilTrip <= 72) {
      throw createError({
        statusCode: 400,
        statusMessage: `Cannot ${action} within 72 hours of your next trip (${tripDate.toDateString()}). Please ${action} after this week's trip.`,
      });
    }
  }

  const statusMap: Record<string, string> = { pause: "paused", resume: "active", cancel: "cancelled" };

  const { data: updated, error } = await client
    .from("event_member_subscriptions")
    .update({ status: statusMap[action] })
    .eq("id", subscription_id)
    .select()
    .single();

  if (error) throw createError({ statusCode: 500, statusMessage: error.message });
  return updated;
});
