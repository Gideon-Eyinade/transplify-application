import { serverSupabaseServiceRole } from "#supabase/server";

function generateSessionKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let key = "TRIP-";
  for (let i = 0; i < 4; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return key;
}

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  // Required Supabase migration (run once):
  //   ALTER TABLE event_booking_sessions
  //     ADD COLUMN IF NOT EXISTS pickup_location  TEXT,
  //     ADD COLUMN IF NOT EXISTS dropoff_location TEXT;

  const { adminId, bus_name, week_date, seats_available, amount_per_seat, pickup_location, dropoff_location } = body;

  if (!adminId || !bus_name || !week_date || !seats_available || !amount_per_seat) {
    throw createError({ statusCode: 400, statusMessage: "Bus name, week date, seats, and amount per seat are required" });
  }

  // Pickup and dropoff are now required
  if (!pickup_location?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Pickup location is required" });
  }
  if (!dropoff_location?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Dropoff location is required" });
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

  // Find or create a bus with this name for this admin
  let bus_id = admin.bus_id as string | null;

  // Look up existing bus by name (case-insensitive)
  const { data: existingBus } = await client
    .from("event_buses")
    .select("id")
    .ilike("name", bus_name.trim())
    .single();

  if (existingBus) {
    bus_id = existingBus.id;
  } else {
    // Create new bus
    const { data: newBus, error: busError } = await client
      .from("event_buses")
      .insert({ name: bus_name.trim(), total_seats: 14, is_active: true })
      .select("id")
      .single();

    if (busError || !newBus) {
      throw createError({ statusCode: 500, statusMessage: busError?.message || "Failed to create bus" });
    }
    bus_id = newBus.id;
  }

  // Update admin's bus_id if not already set
  if (!admin.bus_id) {
    await client
      .from("event_admins")
      .update({ bus_id })
      .eq("id", adminId);
  }

  // Generate a unique session key (retry up to 5 times on collision)
  let session_key = "";
  let keyIsUnique = false;

  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateSessionKey();
    const { data: existing } = await client
      .from("event_booking_sessions")
      .select("id")
      .eq("session_key", candidate)
      .single();

    if (!existing) {
      session_key = candidate;
      keyIsUnique = true;
      break;
    }
  }

  if (!keyIsUnique) {
    throw createError({ statusCode: 500, statusMessage: "Failed to generate a unique session key. Please try again." });
  }

  // Create new session
  const { data: newSession, error } = await client
    .from("event_booking_sessions")
    .insert({
      bus_id,
      session_key,
      week_date,
      seats_available,
      amount_per_seat,
      is_open: true,
      created_by: adminId,
      ...(pickup_location?.trim() ? { pickup_location: pickup_location.trim() } : {}),
      ...(dropoff_location?.trim() ? { dropoff_location: dropoff_location.trim() } : {}),
    })
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return { ...newSession, bus_id };
});
