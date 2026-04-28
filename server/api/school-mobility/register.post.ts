import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const {
    child_name,
    child_age,
    school_name,
    home_address,
    guardian_name,
    guardian_phone,
    plan,
    start_date,
    pickup_time,
    dropoff_time,
  } = body;

  if (
    !child_name ||
    !child_age ||
    !school_name ||
    !home_address ||
    !guardian_name ||
    !guardian_phone ||
    !plan ||
    !start_date ||
    !pickup_time ||
    !dropoff_time
  ) {
    throw createError({ statusCode: 400, statusMessage: "Missing required fields" });
  }

  const client = serverSupabaseServiceRole(event);

  const { data, error } = await client
    .from("school_mobility_registrations")
    .insert({
      child_name,
      child_age: Number(child_age),
      school_name,
      home_address,
      guardian_name,
      guardian_phone,
      guardian_email: body.guardian_email || null,
      alt_phone: body.alt_phone || null,
      plan,
      start_date,
      pickup_time,
      dropoff_time,
      notes: body.notes || null,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return data;
});
