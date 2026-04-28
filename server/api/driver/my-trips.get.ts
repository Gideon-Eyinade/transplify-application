import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const driverId = query.driver_id as string;

  if (!driverId) {
    throw createError({ statusCode: 400, statusMessage: "Missing driver_id" });
  }

  const client = serverSupabaseServiceRole(event);

  // Get bookings assigned to this driver
  const { data, error } = await client
    .from("bookings")
    .select("*")
    .eq("assigned_driver_id", driverId)
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data || [];
});
