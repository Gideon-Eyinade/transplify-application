import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const { memberId } = getQuery(event) as { memberId: string };

  if (!memberId) throw createError({ statusCode: 400, statusMessage: "memberId is required" });

  const { data: member } = await client
    .from("event_members")
    .select("id, email, phone")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const conditions: string[] = [];
  if (member.email) conditions.push(`user_email.eq.${member.email}`);
  if (member.phone) conditions.push(`user_phone.eq.${member.phone}`);

  if (!conditions.length) return [];

  const { data: bookings, error } = await client
    .from("event_bookings")
    .select(`
      *,
      session:event_booking_sessions(
        *,
        bus:event_buses(*)
      )
    `)
    .or(conditions.join(","))
    .order("created_at", { ascending: false });

  if (error) throw createError({ statusCode: 500, statusMessage: error.message });

  return (bookings || []).map((b: any) => ({
    id: b.id,
    seat_number: b.seat_number,
    payment_status: b.payment_status,
    amount: Number(b.amount) || Number(b.session?.amount_per_seat) || 0,
    created_at: b.created_at,
    paystack_reference: b.paystack_reference,
    session_key: b.session?.session_key ?? "—",
    week_date: b.session?.week_date ?? "—",
    bus_name: b.session?.bus?.name ?? "—",
  }));
});
