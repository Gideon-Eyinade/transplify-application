import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { booking_id, paystack_reference } = body;

  if (!booking_id || !paystack_reference) {
    throw createError({ statusCode: 400, statusMessage: "booking_id and paystack_reference are required" });
  }

  // Verify payment with Paystack
  const paystackSecret = process.env.PAYSTACK_SECRET_KEY;

  if (!paystackSecret) {
    throw createError({ statusCode: 500, statusMessage: "Paystack secret key is not configured" });
  }

  const verifyResponse = await fetch(
    `https://api.paystack.co/transaction/verify/${encodeURIComponent(paystack_reference)}`,
    {
      headers: {
        Authorization: `Bearer ${paystackSecret}`,
        "Content-Type": "application/json",
      },
    }
  );

  const verifyData = await verifyResponse.json() as {
    status: boolean;
    data?: { status: string; amount: number };
    message?: string;
  };

  if (!verifyData.status || verifyData.data?.status !== "success") {
    const reason = verifyData.message || verifyData.data?.status || "unknown";
    throw createError({
      statusCode: 400,
      statusMessage: `Payment verification failed: ${reason}`,
    });
  }

  // Fetch the booking to get session info
  const { data: booking, error: bookingError } = await client
    .from("event_bookings")
    .select("*, session:event_booking_sessions(bus_id)")
    .eq("id", booking_id)
    .single();

  if (bookingError || !booking) {
    throw createError({ statusCode: 404, statusMessage: "Booking not found" });
  }

  // Update booking to paid
  const { data: updatedBooking, error: updateError } = await client
    .from("event_bookings")
    .update({ payment_status: "paid", paystack_reference })
    .eq("id", booking_id)
    .select()
    .single();

  if (updateError) {
    throw createError({ statusCode: 500, statusMessage: updateError.message });
  }

  const bookingAmount = booking.amount || 0;
  const busId = booking.session?.bus_id;

  if (busId) {
    // Find admin for this bus
    const { data: adminForBus } = await client
      .from("event_admins")
      .select("id")
      .eq("bus_id", busId)
      .single();

    if (adminForBus) {
      const adminId = adminForBus.id;

      // Get or create wallet for admin
      const { data: existingWallet } = await client
        .from("event_wallets")
        .select("*")
        .eq("admin_id", adminId)
        .single();

      if (existingWallet) {
        const newBalance = (existingWallet.balance || 0) + bookingAmount;
        await client
          .from("event_wallets")
          .update({ balance: newBalance })
          .eq("admin_id", adminId);
      } else {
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
        description: `Paystack payment for booking #${booking_id} (ref: ${paystack_reference})`,
      });
    }
  }

  return updatedBooking;
});
