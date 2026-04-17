import { NextResponse } from "next/server";
import { rateLimit, getRateLimitKey } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip = getRateLimitKey(req);
  if (!rateLimit(ip, { maxRequests: 15, windowMs: 60_000 })) {
    return NextResponse.json(
      { error: "Preveč zahtevkov. Počakaj minuto." },
      { status: 429 }
    );
  }

  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey) {
    return NextResponse.json(
      { error: "Storitev za prepis govora ni na voljo." },
      { status: 503 }
    );
  }

  const formData = await req.formData();
  const audio = formData.get("audio");
  if (!(audio instanceof File) || audio.size < 1000) {
    return NextResponse.json(
      { error: "Audio posnetek je prekratek." },
      { status: 400 }
    );
  }

  const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
  if (audio.size > MAX_AUDIO_BYTES) {
    return NextResponse.json(
      { error: "Audio posnetek je prevelik." },
      { status: 413 }
    );
  }

  if (!audio.type.startsWith("audio/")) {
    return NextResponse.json(
      { error: "Neveljavna vrsta datoteke." },
      { status: 400 }
    );
  }

  const groqForm = new FormData();
  groqForm.append("file", audio, "audio.webm");
  groqForm.append("model", "whisper-large-v3-turbo");
  groqForm.append("language", "sl");
  groqForm.append("response_format", "json");

  try {
    const res = await fetch(
      "https://api.groq.com/openai/v1/audio/transcriptions",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${groqKey}` },
        body: groqForm,
      }
    );

    if (!res.ok) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Groq transcribe error:", res.status, await res.text());
      }
      return NextResponse.json(
        { error: "Prepis govora ni uspel." },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json({ text: data.text });
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Transcribe fetch error:", err);
    }
    return NextResponse.json(
      { error: "Napaka pri prepisu govora." },
      { status: 500 }
    );
  }
}
