import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);

  const email = query.email as string | undefined;
  const phone = query.phone as string | undefined;

  if (!email && !phone) {
    throw createError({ statusCode: 400, statusMessage: "At least one of email or phone is required" });
  }

  // Build OR filter conditions
  const conditions: string[] = [];
  if (email) conditions.push(`user_email.eq.${email}`);
  if (phone) conditions.push(`user_phone.eq.${phone}`);

  const { data: bookings, error } = await client
    .from("event_bookings")
    .select(`
      *,
      session:event_booking_sessions(
        *,
        bus:event_buses(*)
      )
    `)
    .or(conditions.join(","))
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return bookings || [];
});
