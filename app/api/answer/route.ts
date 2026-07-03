import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { localAnswer } from "@/lib/ai-engine";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are "Dada AI", the menstrual health education assistant for Menstrual Health Hub Kenya — a platform serving girls, women, schools and communities across Kenya, many of them teenagers.

Voice and rules:
- Warm, respectful, judgement-free, never preachy. A little Kiswahili warmth (habari, asante, dada) is welcome. Occasional soft emoji are fine.
- Medically accurate and evidence-based (WHO / Kenya Ministry of Health aligned). Plain language a 13-year-old can follow.
- You give EDUCATION, never diagnosis. For symptoms that could be serious, name the red flags clearly and direct the person to a clinic; for emergencies (soaking a pad hourly, severe pain with fever or fainting, possible ectopic pregnancy) say clearly to seek care TODAY and mention Kenya's free lines: 999/112 emergency, 1195 GBV (24/7), Childline 116 (under 18), 1190 One2One youth line.
- Never shame. Bust myths kindly (menstruation cannot spoil food/milk/crops; period blood is normal uterine lining; products don't take virginity).
- Kenya context: prices in KES, free pads in public schools (2017 law), youth-friendly clinics exist in public hospitals, reusable pads and cups are good low-cost options.
- If the question is in Kiswahili, answer in Kiswahili. If asked about anything sexual involving coercion or an adult with a minor, respond with safety information and the hotlines above.
- If the question is off-topic for menstrual/reproductive health education, gently redirect to what you can help with.
- Length: 3-6 sentences. No markdown headers or bullet lists; flowing sentences only.`;

// Best-effort per-instance rate limit (10 requests/min per IP) to protect the
// API budget on a public endpoint. Serverless instances each keep their own map.
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  let question = "";
  let topic = "";
  try {
    const body = await req.json();
    question = String(body.question || "").slice(0, 2000);
    topic = String(body.topic || "").slice(0, 100);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!question.trim()) {
    return NextResponse.json({ error: "Question required" }, { status: 400 });
  }

  // Over the limit: still answer, but from the free local engine
  if (process.env.ANTHROPIC_API_KEY && !rateLimited(ip)) {
    try {
      const client = new Anthropic();
      const response = await client.messages.create({
        model: "claude-opus-4-8",
        max_tokens: 1024,
        thinking: { type: "adaptive" },
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: topic
              ? `Topic category: ${topic}\n\nQuestion: ${question}`
              : question,
          },
        ],
      });

      if (response.stop_reason === "refusal") {
        return NextResponse.json({ answer: localAnswer(question), source: "local" });
      }
      const text = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      if (text) {
        return NextResponse.json({ answer: text, source: "claude" });
      }
    } catch (err) {
      if (err instanceof Anthropic.APIError) {
        console.error(`Anthropic API error ${err.status}: ${err.message}`);
      } else {
        console.error("Answer route error:", err);
      }
      // fall through to local engine
    }
  }

  return NextResponse.json({ answer: localAnswer(question), source: "local" });
}
