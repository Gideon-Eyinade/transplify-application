import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { memberId, reference } = body;

  if (!memberId || !reference) {
    throw createError({ statusCode: 400, statusMessage: "memberId and reference are required" });
  }

  const { data: member } = await client
    .from("event_members")
    .select("id")
    .eq("id", memberId)
    .single();

  if (!member) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const { data: dup } = await client
    .from("event_member_wallet_transactions")
    .select("id")
    .eq("paystack_reference", reference)
    .maybeSingle();

  if (dup) throw createError({ statusCode: 409, statusMessage: "This payment has already been processed" });

  const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
  const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${paystackSecret}` },
  });
  const verifyData = await res.json();

  if (!verifyData.status || verifyData.data?.status !== "success") {
    const reason = verifyData.data?.gateway_response || verifyData.message || "Unknown error";
    throw createError({ statusCode: 402, statusMessage: `Payment verification failed: ${reason}` });
  }

  const paidAmount = Math.floor(verifyData.data.amount / 100);

  const { data: wallet } = await client
    .from("event_member_wallets")
    .select("balance")
    .eq("member_id", memberId)
    .single();

  const newBalance = (wallet?.balance ?? 0) + paidAmount;

  await client.from("event_member_wallets").update({ balance: newBalance }).eq("member_id", memberId);

  await client.from("event_member_wallet_transactions").insert({
    member_id: memberId,
    amount: paidAmount,
    type: "credit",
    description: "Wallet top-up via Paystack",
    paystack_reference: reference,
    status: "success",
  });

  return { balance: newBalance, amount: paidAmount };
});
