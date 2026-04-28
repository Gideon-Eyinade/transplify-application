import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const config = useRuntimeConfig();

  if (query.password !== config.adminPassword) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("bookings")
    .select("*, assigned_driver:drivers!bookings_assigned_driver_id_fkey(id, full_name, phone, email)")
    .order("created_at", { ascending: false });

  if (error) {
    // Fallback without join if foreign key doesn't exist yet
    const { data: fallbackData, error: fallbackError } = await client
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (fallbackError) {
      throw createError({ statusCode: 500, statusMessage: fallbackError.message });
    }

    return fallbackData;
  }

  return data;
});
