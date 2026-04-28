import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const query = getQuery(event);
  const adminId = query.adminId as string;

  if (!adminId) {
    throw createError({ statusCode: 400, statusMessage: "adminId is required" });
  }

  const { data: admin } = await client
    .from("event_admins")
    .select("*")
    .eq("id", adminId)
    .single();

  if (!admin) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  // Get or create wallet
  let { data: wallet } = await client
    .from("event_wallets")
    .select("*")
    .eq("admin_id", adminId)
    .single();

  if (!wallet) {
    const { data: newWallet, error: createErr } = await client
      .from("event_wallets")
      .insert({ admin_id: adminId, balance: 0, is_enabled: true })
      .select()
      .single();
    if (createErr) throw createError({ statusCode: 500, statusMessage: createErr.message });
    wallet = newWallet;
  }

  // Get last 20 transactions
  const { data: transactions } = await client
    .from("event_wallet_transactions")
    .select("*")
    .eq("admin_id", adminId)
    .order("created_at", { ascending: false })
    .limit(20);

  // Per-event payment breakdown
  const { data: sessions } = await client
    .from("event_booking_sessions")
    .select("id, session_key, week_date, seats_available, amount_per_seat")
    .eq("bus_id", admin.bus_id)
    .order("created_at", { ascending: false });

  const eventBreakdown = [];
  if (sessions?.length) {
    const sessionIds = sessions.map((s) => s.id);
    const { data: bookings } = await client
      .from("event_bookings")
      .select("session_id, payment_status, amount")
      .in("session_id", sessionIds);

    const grouped: Record<string, { paid: number; pending: number; total_paid: number }> = {};
    sessions.forEach((s) => { grouped[s.id] = { paid: 0, pending: 0, total_paid: 0 }; });
    (bookings || []).forEach((b) => {
      if (!grouped[b.session_id]) return;
      if (b.payment_status === "paid") {
        grouped[b.session_id].paid += 1;
        grouped[b.session_id].total_paid += b.amount || 0;
      } else if (b.payment_status === "pending") {
        grouped[b.session_id].pending += 1;
      }
    });

    for (const s of sessions) {
      eventBreakdown.push({
        session_key: s.session_key,
        week_date: s.week_date,
        seats_available: s.seats_available,
        amount_per_seat: s.amount_per_seat,
        paid_seats: grouped[s.id]?.paid ?? 0,
        pending_seats: grouped[s.id]?.pending ?? 0,
        total_collected: grouped[s.id]?.total_paid ?? 0,
      });
    }
  }

  return {
    balance: wallet?.balance ?? 0,
    enabled: wallet?.is_enabled ?? true,
    transactions: transactions || [],
    eventBreakdown,
    bank_name: admin.bank_name ?? "",
    account_number: admin.account_number ?? "",
    account_name: admin.account_name ?? "",
  };
});
