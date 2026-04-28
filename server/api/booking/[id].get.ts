import { serverSupabaseServiceRole, serverSupabaseUser } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event);

  if (!user || !user.id) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: "Missing booking ID" });
  }

  // Use service role client to bypass RLS
  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("bookings")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    throw createError({ statusCode: 404, statusMessage: "Booking not found" });
  }

  return data;
});
