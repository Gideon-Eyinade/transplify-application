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

  const { data: transactions } = await client
    .from("event_member_wallet_transactions")
    .select("*")
    .eq("member_id", memberId)
    .order("created_at", { ascending: false });

  const txList = transactions || [];
  const isSuccess = (s: string) => s === "success" || s === "completed";
  const totalFunded = txList
    .filter((t) => t.type === "credit" && isSuccess(t.status))
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const totalSpent = txList
    .filter((t) => t.type === "debit" && isSuccess(t.status))
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);

  return {
    balance: Number(wallet?.balance) || 0,
    total_funded: totalFunded,
    total_spent: totalSpent,
    transactions: txList.slice(0, 20),
  };
});
