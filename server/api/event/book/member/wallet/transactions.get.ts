import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const q = getQuery(event) as any;
  const { memberId, type, status, page: rawPage } = q;
  const page = parseInt(rawPage || "1");
  const limit = 20;
  const offset = (page - 1) * limit;

  if (!memberId) throw createError({ statusCode: 400, statusMessage: "memberId is required" });

  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  let query = client
    .from("event_member_wallet_transactions")
    .select("*", { count: "exact" })
    .eq("member_id", memberId)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (type && type !== "all") query = query.eq("type", type);
  if (status && status !== "all") query = query.eq("status", status);

  const { data: transactions, count } = await query;

  return {
    transactions: transactions || [],
    total: count ?? 0,
    page,
    pages: Math.ceil((count ?? 0) / limit),
  };
});
