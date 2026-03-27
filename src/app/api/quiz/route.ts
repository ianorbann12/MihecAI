import { generateText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { getModel, LITELLM_BASE_URL } from "@/lib/config";
import { SubjectSlug, Grade, getGradeTier } from "@/types";
import { getTopic } from "@/lib/curriculum";
import { TUTOR_NAME } from "@/lib/config";
import { rateLimit, getRateLimitKey } from "@/lib/rate-limit";
import { quizRequestSchema, quizResponseSchema } from "@/lib/validate";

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
  const defaultNum = tier === "lower" ? 5 : tier === "middle" ? 7 : 8;
  const numQuestions = requestedNum ?? defaultNum;

  const topicContext = topicConfig
    ? `Tema: "${topicConfig.name}" — ${topicConfig.description}.`
    : `Predmet: ${subject}.`;

  const difficultyContext = difficulty
    ? `\nUčenec pravi, da mu ne gre: "${difficulty}". Prilagodi vprašanja TOČNO temu, kar učencu dela težave.`
    : "";

  const prompt = `Si ${TUTOR_NAME}, prijazen tutor za ${grade}. razred osnovne šole v Sloveniji.

${topicContext}${difficultyContext}

Generiraj TOČNO ${numQuestions} vprašanj z možnimi odgovori A, B, C, D.

PRAVILA:
- Vsa vprašanja, odgovori in razlage MORAJO biti v BREZHIBNI KNJIŽNI SLOVENŠČINI — pravilne sklanjatve, spregatve, šumniki (č, š, ž), slovenska abeceda, brez pogovornega jezika, srbizmov ali anglicizmov
- Vprašanja morajo biti primerna za ${grade}. razred (${tier === "lower" ? "6-8 let, zelo preprosta" : tier === "middle" ? "9-11 let, zmerno zahtevna" : "12-15 let, zahtevna"})
- Vprašanja naj pokrivajo različne vidike teme
- NUJNO: Vsako vprašanje MORA biti EDINSTVENO in DRUGAČNO od vseh ostalih. NE ponavljaj istih vprašanj, istih konceptov ali istih formulacij. Vsako vprašanje naj preverja DRUG vidik ali DRUGO znanje znotraj teme.
- Napačni odgovori (distraktorji) morajo biti verjetni — ne smejo biti očitno napačni
- NUJNO: Pravilen odgovor NE SME biti vedno najdaljši ali najkrajši. Vsi odgovori (A, B, C, D) morajo biti PODOBNE DOLŽINE. Naključno razporedi pravilen odgovor med vse možnosti.
- Razlaga pravilnega odgovora naj bo kratka (1-2 stavka)
- Stopnjuj zahtevnost: prva vprašanja lažja, zadnja težja
${tier === "lower" ? "- Uporabljaj preproste besede in kratke stavke\n- Dodaj emoji v vprašanja kjer je smiselno" : ""}

Odgovori IZKLJUČNO z veljavnim JSON objektom v naslednji obliki (brez kakršnegakoli besedila pred ali za JSON):
{
  "questions": [
    {
      "question": "Besedilo vprašanja?",
      "options": [
        { "label": "A", "text": "Odgovor A" },
        { "label": "B", "text": "Odgovor B" },
        { "label": "C", "text": "Odgovor C" },
        { "label": "D", "text": "Odgovor D" }
      ],
      "correctAnswer": "B",
      "explanation": "Razlaga zakaj je B pravilni odgovor."
    }
  ]
}`;

  let result;
  try {
    result = await generateText({
      model: litellm.chatModel(getModel()),
      prompt,
      maxTokens: 4096,
    });
  } catch (err) {
    console.error("Quiz LLM error:", err);
    return Response.json(
      { error: "Napaka pri klicu AI modela. Poskusi znova." },
      { status: 502 }
    );
  }

  // Extract JSON from the response
  let jsonStr = result.text.trim();
  const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim();
  }
  const braceStart = jsonStr.indexOf("{");
  const braceEnd = jsonStr.lastIndexOf("}");
  if (braceStart !== -1 && braceEnd > braceStart) {
    jsonStr = jsonStr.slice(braceStart, braceEnd + 1);
  }

  try {
    const raw = JSON.parse(jsonStr);
    const validated = quizResponseSchema.parse(raw);
    return Response.json(validated);
  } catch (err) {
    console.error("Quiz parse/validate error:", err);
    return Response.json(
      { error: "Napaka pri generiranju vaj. Poskusi znova." },
      { status: 500 }
    );
  }
}
