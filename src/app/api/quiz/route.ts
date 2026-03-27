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

  const isEnglish = subject === "anglescina";

  const topicContext = topicConfig
    ? isEnglish
      ? `Topic: "${topicConfig.name}" — ${topicConfig.description}.`
      : `Tema: "${topicConfig.name}" — ${topicConfig.description}.`
    : isEnglish
      ? `Subject: English.`
      : `Predmet: ${subject}.`;

  const difficultyContext = difficulty
    ? isEnglish
      ? `\nThe student says they struggle with: "${difficulty}". Adapt the questions to EXACTLY what the student finds difficult.`
      : `\nUčenec pravi, da mu ne gre: "${difficulty}". Prilagodi vprašanja TOČNO temu, kar učencu dela težave.`
    : "";

  const prompt = isEnglish
    ? `You are ${TUTOR_NAME}, a friendly English tutor for grade ${grade} students at a primary school in Slovenia.

${topicContext}${difficultyContext}

Generate EXACTLY ${numQuestions} multiple-choice questions with answers A, B, C, D.

ABSOLUTE RULE: EVERYTHING MUST BE IN ENGLISH. Every question, every answer option, every explanation — written ENTIRELY in English. NOT A SINGLE WORD in Slovenian. This is an English class — students learn by reading English.

RULES:
- All questions, answer options, and explanations MUST be in English only
- Questions must be appropriate for grade ${grade} (${tier === "lower" ? "age 6-8, very simple English" : tier === "middle" ? "age 9-11, moderate English" : "age 12-15, challenging English"})
- Questions should cover different aspects of the topic
- IMPORTANT: Each question MUST be UNIQUE and DIFFERENT from all others. Do NOT repeat the same questions, concepts, or phrasings. Each question should test a DIFFERENT aspect of the topic.
- Wrong answers (distractors) must be plausible — they should not be obviously wrong
- IMPORTANT: The correct answer must NOT always be the longest or shortest. All answers (A, B, C, D) should be SIMILAR LENGTH. Randomly distribute the correct answer.
- IMPORTANT: ALWAYS verify that the correct answer is ACTUALLY among the A, B, C, D options. If none of the options would be correct, you MUST include "None of the above" as one of the four options and mark it as correct. NEVER create a question where no option is correct.
- Explanation of the correct answer should be short (1-2 sentences, in English)
- Gradually increase difficulty: first questions easier, last ones harder
${tier === "lower" ? "- Use simple words and short sentences\n- Add emoji to questions where appropriate" : ""}

Respond EXCLUSIVELY with a valid JSON object in this format (no text before or after the JSON):
{
  "questions": [
    {
      "question": "Question text in English?",
      "options": [
        { "label": "A", "text": "Answer A in English" },
        { "label": "B", "text": "Answer B in English" },
        { "label": "C", "text": "Answer C in English" },
        { "label": "D", "text": "Answer D in English" }
      ],
      "correctAnswer": "B",
      "explanation": "Explanation in English why B is correct."
    }
  ]
}`
    : `Si ${TUTOR_NAME}, prijazen tutor za ${grade}. razred osnovne šole v Sloveniji.

${topicContext}${difficultyContext}

Generiraj TOČNO ${numQuestions} vprašanj z možnimi odgovori A, B, C, D.

PRAVILA:
- Vsa vprašanja, odgovori in razlage MORAJO biti v BREZHIBNI KNJIŽNI SLOVENŠČINI — pravilne sklanjatve, spregatve, šumniki (č, š, ž), slovenska abeceda, brez pogovornega jezika, srbizmov ali anglicizmov
- Vprašanja morajo biti primerna za ${grade}. razred (${tier === "lower" ? "6-8 let, zelo preprosta" : tier === "middle" ? "9-11 let, zmerno zahtevna" : "12-15 let, zahtevna"})
- Vprašanja naj pokrivajo različne vidike teme
- NUJNO: Vsako vprašanje MORA biti EDINSTVENO in DRUGAČNO od vseh ostalih. NE ponavljaj istih vprašanj, istih konceptov ali istih formulacij. Vsako vprašanje naj preverja DRUG vidik ali DRUGO znanje znotraj teme.
- Napačni odgovori (distraktorji) morajo biti verjetni — ne smejo biti očitno napačni
- NUJNO: Pravilen odgovor NE SME biti vedno najdaljši ali najkrajši. Vsi odgovori (A, B, C, D) morajo biti PODOBNE DOLŽINE. Naključno razporedi pravilen odgovor med vse možnosti.
- NUJNO: VEDNO preveri, da je pravilen odgovor DEJANSKO med možnostmi A, B, C, D. Če noben odgovor ni pravilen, MORAŠ dodati možnost "Nobena od zgornjih možnosti ni pravilna." kot eno izmed štirih možnosti in jo označiti kot pravilno. NIKOLI ne sme biti vprašanje brez pravilnega odgovora med ponujenimi možnostmi.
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
