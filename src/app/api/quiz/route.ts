import { streamText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { getModel, LITELLM_BASE_URL } from "@/lib/config";
import { SubjectSlug, Grade, getGradeTier } from "@/types";
import { getTopic } from "@/lib/curriculum";
import { TUTOR_NAME } from "@/lib/config";
import { rateLimit, getRateLimitKey } from "@/lib/rate-limit";
import { quizRequestSchema, sanitizePromptInput } from "@/lib/validate";

const litellm = createOpenAICompatible({
  name: "litellm",
  baseURL: LITELLM_BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.LITELLM_API_KEY}`,
  },
});

export async function POST(req: Request) {
  const ip = getRateLimitKey(req);
  if (!rateLimit(ip, { maxRequests: 10, windowMs: 60_000 })) {
    return Response.json(
      { error: "Preveč zahtevkov. Počakaj minuto." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = quizRequestSchema.parse(await req.json());
  } catch {
    return Response.json({ error: "Neveljavna zahteva." }, { status: 400 });
  }

  const { subject, grade, topic: topicSlug, difficulty, numQuestions: requestedNum } = body;

  const topicConfig =
    topicSlug && topicSlug !== "prosto"
      ? getTopic(subject as SubjectSlug, grade as Grade, topicSlug)
      : undefined;

  const tier = getGradeTier(grade as Grade);
  const defaultNum = tier === "lower" ? 3 : tier === "middle" ? 5 : 5;
  const numQuestions = requestedNum ?? defaultNum;

  const isEnglish = subject === "anglescina";

  const topicContext = topicConfig
    ? isEnglish
      ? `Topic: "${topicConfig.name}" — ${topicConfig.description}.`
      : `Tema: "${topicConfig.name}" — ${topicConfig.description}.`
    : isEnglish
      ? `Subject: English.`
      : `Predmet: ${subject}.`;

  const safeDifficulty = difficulty ? sanitizePromptInput(difficulty) : "";
  const difficultyContext = safeDifficulty
    ? isEnglish
      ? `\nThe student says they struggle with: '${safeDifficulty}'. Adapt the questions to EXACTLY what the student finds difficult.`
      : `\nUčenec pravi, da mu ne gre: '${safeDifficulty}'. Prilagodi vprašanja TOČNO temu, kar učencu dela težave.`
    : "";

  const ageHint = tier === "lower" ? "age 6-8, very simple" : tier === "middle" ? "age 9-11, moderate" : "age 12-15, challenging";
  const emojiHint = tier === "lower" ? " Use simple words, short sentences, add emoji." : "";

  const prompt = isEnglish
    ? `You are ${TUTOR_NAME}, English tutor for grade ${grade} (${ageHint}).
${topicContext}${difficultyContext}
Generate EXACTLY ${numQuestions} multiple-choice questions (A,B,C,D). EVERYTHING IN ENGLISH ONLY.
Rules: each question unique, plausible distractors, similar-length options, randomize correct answer position, correct answer MUST be among options, short explanation (1 sentence), easy→hard.${emojiHint}
Reply with ONLY valid JSON: {"questions":[{"question":"...","options":[{"label":"A","text":"..."},{"label":"B","text":"..."},{"label":"C","text":"..."},{"label":"D","text":"..."}],"correctAnswer":"B","explanation":"..."}]}`
    : `Si ${TUTOR_NAME}, tutor za ${grade}. razred (${ageHint}).
${topicContext}${difficultyContext}
Generiraj TOČNO ${numQuestions} vprašanj (A,B,C,D). Vse v KNJIŽNI SLOVENŠČINI (pravilni šumniki, sklanjatve).
Pravila: vsako vprašanje edinstveno, verjetni distraktorji, podobna dolžina odgovorov, naključna pozicija pravilnega, pravilen odgovor MORA biti med možnostmi, kratka razlaga (1 stavek), lažja→težja.${emojiHint}
Odgovori SAMO z veljavnim JSON: {"questions":[{"question":"...","options":[{"label":"A","text":"..."},{"label":"B","text":"..."},{"label":"C","text":"..."},{"label":"D","text":"..."}],"correctAnswer":"B","explanation":"..."}]}`;

  try {
    const result = streamText({
      model: litellm.chatModel(getModel()),
      prompt,
      maxTokens: numQuestions * 250 + 200,
    });
    return result.toTextStreamResponse();
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Quiz LLM error:", err);
    }
    return Response.json(
      { error: "Napaka pri klicu AI modela. Poskusi znova." },
      { status: 502 }
    );
  }
}
