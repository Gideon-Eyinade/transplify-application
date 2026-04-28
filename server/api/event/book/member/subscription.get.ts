import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const { memberId } = getQuery(event) as { memberId: string };

  if (!memberId) throw createError({ statusCode: 400, statusMessage: "memberId is required" });

  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const { data: wallet } = await client
    .from("event_member_wallets")
    .select("balance")
    .eq("member_id", memberId)
    .single();

  // Fetch all subscriptions for this member (active, paused, cancelled)
  const { data: allSubs, error: allSubsErr } = await client
    .from("event_member_subscriptions")
    .select("*")
    .eq("member_id", memberId)
    .order("created_at", { ascending: false });

  if (allSubsErr) console.error("[subscription.get] allSubs query error:", allSubsErr);

  const subBusIds = Array.from(
    new Set((allSubs || []).map((s: any) => s.bus_id).filter(Boolean)),
  );
  let subBusMap: Record<string, { id: string; name: string }> = {};
  if (subBusIds.length) {
    const { data: buses } = await client
      .from("event_buses")
      .select("id, name")
      .in("id", subBusIds);
    subBusMap = Object.fromEntries(
      (buses || []).map((b: any) => [b.id, { id: b.id, name: b.name }]),
    );
  }

  const activeSubs = (allSubs || [])
    .filter((s: any) => s.status !== "cancelled")
    .map((s: any) => ({ ...s, bus: subBusMap[s.bus_id] ?? null }));
  const activeBusIds = new Set(
    activeSubs
      .filter((s: any) => ["active", "paused"].includes(s.status))
      .map((s: any) => s.bus_id),
  );

  // Fetch open sessions, excluding buses the member already subscribes to
  const { data: openSessions } = await client
    .from("event_booking_sessions")
    .select("id, bus_id, session_key, week_date, amount_per_seat, pickup_location, dropoff_location, bus:event_buses(id, name)")
    .eq("is_open", true)
    .order("created_at", { ascending: false });

  const availableSessions = (openSessions || [])
    .filter((s: any) => !activeBusIds.has(s.bus_id))
    .map((s: any) => ({
      session_id: s.id,
      bus_id: s.bus_id,
      bus_name: s.bus?.name ?? "Bus",
      session_key: s.session_key,
      week_date: s.week_date,
      weekly_amount: s.amount_per_seat,
      pickup_location: s.pickup_location ?? null,
      dropoff_location: s.dropoff_location ?? null,
    }));

  // Attach recent logs to each active subscription
  const subsWithLogs = await Promise.all(
    activeSubs.map(async (sub: any) => {
      const { data: logs } = await client
        .from("event_member_subscription_logs")
        .select("*")
        .eq("subscription_id", sub.id)
        .order("billing_date", { ascending: false })
        .limit(5);
      return {
        ...sub,
        bus_name: sub.bus?.name ?? "Bus",
        logs: logs || [],
      };
    }),
  );

  return {
    subscriptions: subsWithLogs,
    wallet_balance: wallet?.balance ?? 0,
    available_sessions: availableSessions,
  };
});
