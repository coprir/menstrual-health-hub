import { NextRequest, NextResponse } from "next/server";
import { normalizeKenyanPhone, displayKenyanPhone } from "@/lib/phone";
import {
  smsConfigured,
  redisConfigured,
  sendSms,
  saveSubscription,
  reminderText,
} from "@/lib/sms";

export const runtime = "nodejs";

const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const e = hits.get(ip);
  if (!e || now > e.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  return ++e.count > 5;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many attempts — please wait a minute." }, { status: 429 });
  }

  let phoneRaw = "", nextDate = "", cycleLen = 28, lang: "en" | "sw" = "en";
  try {
    const body = await req.json();
    phoneRaw = String(body.phone || "");
    nextDate = String(body.nextDate || "");
    cycleLen = Number(body.cycleLen) || 28;
    lang = body.lang === "sw" ? "sw" : "en";
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const phone = normalizeKenyanPhone(phoneRaw);
  if (!phone) {
    return NextResponse.json(
      { error: "Enter a valid Kenyan phone number (e.g. 0712 345 678)." },
      { status: 400 }
    );
  }
  const next = new Date(nextDate + "T00:00:00Z");
  if (isNaN(next.getTime())) {
    return NextResponse.json({ error: "Missing prediction — set up the tracker first." }, { status: 400 });
  }

  const dateStr = next.toISOString().slice(0, 10);
  const daysAway = Math.max(0, Math.round((next.getTime() - Date.now()) / 86400000));
  const confirmation =
    lang === "sw"
      ? `MH Hub Kenya: Umesajiliwa. Tutakukumbusha siku 2 kabla ya ${dateStr}. Jibu STOP kusitisha.`
      : `MH Hub Kenya: You're subscribed. We'll remind you 2 days before ${dateStr}. Reply STOP to opt out.`;

  let smsResult: { ok: boolean; detail: string } | null = null;
  if (smsConfigured()) {
    smsResult = await sendSms(phone, confirmation);
  }

  let scheduled = false;
  if (redisConfigured()) {
    try {
      await saveSubscription({ phone, nextDate: dateStr, cycleLen, lang });
      scheduled = true;
    } catch (err) {
      console.error("Subscription save failed:", err);
    }
  }

  return NextResponse.json({
    mode: smsConfigured() ? "live" : "simulation",
    sent: smsResult?.ok ?? false,
    scheduled,
    phone: displayKenyanPhone(phone),
    preview: reminderText(daysAway, dateStr, lang),
    message: smsConfigured()
      ? smsResult?.ok
        ? `Confirmation SMS sent to ${displayKenyanPhone(phone)}.${scheduled ? " Reminder scheduled 2 days before your expected date." : ""}`
        : `SMS gateway responded: ${smsResult?.detail}. Please check the number and try again.`
      : "Simulation: in live mode this SMS is delivered to your phone now. Enabling delivery requires Africa's Talking credentials.",
  });
}
