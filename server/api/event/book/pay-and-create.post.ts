import { serverSupabaseServiceRole } from "#supabase/server";
import { enforceRateLimit } from "~/server/utils/rate-limiter";

export default defineEventHandler(async (event) => {
  // 5 payment attempts per minute per IP
  enforceRateLimit(event, "payment:event", 5, 60 * 1000);

  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  const { session_id, user_name, user_phone, user_email, seat_numbers, paystack_reference, passenger_names, passenger_phones } = body;

  // Support legacy single seat_number
  const seats: number[] = seat_numbers ?? (body.seat_number !== undefined ? [body.seat_number] : []);

  if (!session_id || !user_name || !user_phone || !seats.length || !paystack_reference) {
    throw createError({
      statusCode: 400,
      statusMessage: "session_id, user_name, user_phone, seat_numbers, and paystack_reference are required",
    });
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

  const verifyData = (await verifyResponse.json()) as {
    status: boolean;
    data?: { status: string; amount: number };
    message?: string;
  };

  if (!verifyData.status || verifyData.data?.status !== "success") {
    const reason = verifyData.message || verifyData.data?.status || "unknown";
    throw createError({ statusCode: 400, statusMessage: `Payment verification failed: ${reason}` });
  }

  // Check reference not already used
  const { data: existingRef } = await client
    .from("event_bookings")
    .select("id")
    .eq("paystack_reference", paystack_reference)
    .limit(1)
    .maybeSingle();

  if (existingRef) {
    throw createError({ statusCode: 409, statusMessage: "This payment reference has already been used" });
  }

  // Validate session
  const { data: session } = await client
    .from("event_booking_sessions")
    .select("*")
    .eq("id", session_id)
    .single();

  if (!session) throw createError({ statusCode: 404, statusMessage: "Session not found" });
  if (!session.is_open) throw createError({ statusCode: 400, statusMessage: "This booking session is closed" });

  // Check none of the requested seats are already booked
  const { data: alreadyBooked } = await client
    .from("event_bookings")
    .select("seat_number")
    .eq("session_id", session_id)
    .eq("payment_status", "paid")
    .in("seat_number", seats);

  if (alreadyBooked?.length) {
    const taken = alreadyBooked.map((b: any) => b.seat_number).join(", ");
    throw createError({ statusCode: 409, statusMessage: `Seat(s) ${taken} already booked` });
  }

  // Check capacity
  const { data: paidBookings } = await client
    .from("event_bookings")
    .select("id")
    .eq("session_id", session_id)
    .eq("payment_status", "paid");

  const paidCount = paidBookings?.length || 0;
  if (paidCount + seats.length > session.seats_available) {
    throw createError({ statusCode: 400, statusMessage: "Not enough seats available for this session" });
  }

  // Create one booking record per seat, using per-seat name/phone when provided
  const names: string[] = Array.isArray(passenger_names) ? passenger_names : [];
  const phones: string[] = Array.isArray(passenger_phones) ? passenger_phones : [];
  const insertRows = seats.map((seat_number, i) => ({
    session_id,
    user_name: names[i]?.trim() || user_name,
    user_phone: phones[i]?.trim() || user_phone,
    seat_number,
    amount: session.amount_per_seat,
    payment_status: "paid",
    paystack_reference,
    ...(user_email ? { user_email } : {}),
  }));

  const { data: newBookings, error: insertError } = await client
    .from("event_bookings")
    .insert(insertRows)
    .select();

  if (insertError) {
    throw createError({ statusCode: 500, statusMessage: insertError.message });
  }

  // Credit admin wallet for total amount
  const busId = session.bus_id;
  if (busId) {
    const { data: adminForBus } = await client
      .from("event_admins")
      .select("id")
      .eq("bus_id", busId)
      .single();

    if (adminForBus) {
      const adminId = adminForBus.id;
      const totalAmount = session.amount_per_seat * seats.length;

      const { data: existingWallet } = await client
        .from("event_wallets")
        .select("*")
        .eq("admin_id", adminId)
        .single();

      if (existingWallet) {
        await client
          .from("event_wallets")
          .update({ balance: (existingWallet.balance || 0) + totalAmount })
          .eq("admin_id", adminId);
      } else {
        await client
          .from("event_wallets")
          .insert({ admin_id: adminId, balance: totalAmount, is_enabled: true });
      }

      await client.from("event_wallet_transactions").insert({
        admin_id: adminId,
        booking_id: newBookings![0].id,
        amount: totalAmount,
        type: "credit",
        description: `Payment for ${seats.length} seat(s) (ref: ${paystack_reference})`,
      });
    }
  }

  return {
    bookings: newBookings,
    seat_numbers: seats,
    total_amount: session.amount_per_seat * seats.length,
    user_name,
    user_phone,
    user_email: user_email || null,
    bus_name: session.bus_name ?? null,
    week_date: session.week_date,
  };
});
