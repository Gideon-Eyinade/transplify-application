import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { adminId, booking_id } = body;

  if (!adminId || !booking_id) {
    throw createError({ statusCode: 400, statusMessage: "adminId and booking_id are required" });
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

  // Fetch booking to get the amount
  const { data: booking, error: bookingError } = await client
    .from("event_bookings")
    .select("*")
    .eq("id", booking_id)
    .single();

  if (bookingError || !booking) {
    throw createError({ statusCode: 404, statusMessage: "Booking not found" });
  }

  // Update booking to paid
  const { data: updatedBooking, error: updateError } = await client
    .from("event_bookings")
    .update({ payment_status: "paid" })
    .eq("id", booking_id)
    .select()
    .single();

  if (updateError) {
    throw createError({ statusCode: 500, statusMessage: updateError.message });
  }

  const bookingAmount = booking.amount || 0;

  // Get or create wallet for admin
  const { data: existingWallet } = await client
    .from("event_wallets")
    .select("*")
    .eq("admin_id", adminId)
    .single();

  if (existingWallet) {
    // Update existing wallet balance
    const newBalance = (existingWallet.balance || 0) + bookingAmount;
    await client
      .from("event_wallets")
      .update({ balance: newBalance })
      .eq("admin_id", adminId);
  } else {
    // Create wallet
    await client
      .from("event_wallets")
      .insert({ admin_id: adminId, balance: bookingAmount, is_enabled: true });
  }

  // Create wallet transaction record
  await client.from("event_wallet_transactions").insert({
    admin_id: adminId,
    booking_id: booking_id,
    amount: bookingAmount,
    type: "credit",
    description: `Payment received for booking #${booking_id}`,
  });

  return updatedBooking;
});
