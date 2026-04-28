import Anthropic from "@anthropic-ai/sdk";
import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);
  const { message, history = [] } = body;

  if (!message?.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Message is required" });
  }

  // Fetch open sessions with bus info for context
  const { data: sessions } = await client
    .from("event_booking_sessions")
    .select("id, session_key, week_date, amount_per_seat, seats_available, is_open, bus:buses(name)")
    .eq("is_open", true)
    .order("created_at", { ascending: false })
    .limit(10);

  const sessionContext = sessions?.length
    ? sessions
        .map((s: any) => {
          const bus = s.bus?.name ?? "Unknown Bus";
          const dates = s.week_date ?? "TBD";
          const price = s.amount_per_seat ? `₦${Number(s.amount_per_seat).toLocaleString()}` : "Free";
          const seats = s.seats_available ?? "N/A";
          return `- ${bus}: Key ${s.session_key}, Date(s): ${dates}, Price: ${price}/seat, Total seats: ${seats}`;
        })
        .join("\n")
    : "No open sessions at the moment.";

  const systemPrompt = `You are a friendly booking assistant for Transplify, a Nigerian transportation platform. Your job is to help members and guests with questions about booking bus seats for events/trips.

Current open booking sessions:
${sessionContext}

Guidelines:
- Answer questions about available buses, dates, pricing, and how to book
- Help users understand the subscription model (weekly auto-debit from wallet)
- Keep answers short, friendly, and in plain English
- Use ₦ for Nigerian Naira amounts
- If you don't know something specific (like exact seat availability), tell the user to check the booking page directly
- Do NOT make up session keys, prices, or availability not listed above
- If asked about something unrelated to booking/transport, politely redirect to booking topics`;

  const anthropic = new Anthropic({ apiKey: config.anthropicApiKey });

  const messages: Anthropic.MessageParam[] = [
    ...history.slice(-8).map((m: { role: string; content: string }) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user", content: message },
  ];

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 400,
    system: systemPrompt,
    messages,
  });

  const reply = response.content[0].type === "text" ? response.content[0].text : "";

  return { reply };
});
