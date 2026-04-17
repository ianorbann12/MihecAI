import { streamText, convertToCoreMessages } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { getSystemPrompt } from "@/lib/system-prompts";
import { getModel, LITELLM_BASE_URL, MAX_TOKENS } from "@/lib/config";
import { SubjectSlug, Grade } from "@/types";
import { getTopic } from "@/lib/curriculum";
import { rateLimit, getRateLimitKey } from "@/lib/rate-limit";
import { chatRequestSchema } from "@/lib/validate";

const litellm = createOpenAICompatible({
  name: "litellm",
  baseURL: LITELLM_BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.LITELLM_API_KEY}`,
  },
});

export async function POST(req: Request) {
  const ip = getRateLimitKey(req);
  if (!rateLimit(ip, { maxRequests: 30, windowMs: 60_000 })) {
    return Response.json(
      { error: "Preveč zahtevkov. Počakaj minuto." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = chatRequestSchema.parse(await req.json());
  } catch {
    return Response.json({ error: "Neveljavna zahteva." }, { status: 400 });
  }

  const { messages, subject, grade, topic: topicSlug, mode } = body;

  const topicConfig =
    topicSlug && topicSlug !== "prosto"
      ? getTopic(subject as SubjectSlug, grade as Grade, topicSlug)
      : undefined;

  const systemPrompt = getSystemPrompt(
    subject as SubjectSlug,
    grade as Grade,
    topicConfig,
    mode
  );

  try {
    const result = streamText({
      model: litellm.chatModel(getModel()),
      system: systemPrompt,
      messages: convertToCoreMessages(messages),
      maxTokens: MAX_TOKENS,
    });

    return result.toDataStreamResponse();
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Chat LLM error:", err);
    }
    return Response.json(
      { error: "Napaka pri klicu AI modela." },
      { status: 502 }
    );
  }
}
