import { NextRequest, NextResponse } from "next/server";
import { mpesaConfigured, stkPush } from "@/lib/mpesa";
import { normalizeKenyanPhone } from "@/lib/phone";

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

  let phoneRaw = "", amountRaw = 0;
  try {
    const body = await req.json();
    phoneRaw = String(body.phone || "");
    amountRaw = Number(body.amount);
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
  const amount = Math.round(amountRaw);
  if (!Number.isFinite(amount) || amount < 1 || amount > 150000) {
    return NextResponse.json({ error: "Amount must be between KES 1 and KES 150,000." }, { status: 400 });
  }

  if (mpesaConfigured()) {
    try {
      const result = await stkPush(phone, amount, "MHHUBKE");
      return NextResponse.json({
        mode: "live",
        checkoutRequestId: result.checkoutRequestId,
        message: "Check your phone — enter your M-PESA PIN to complete the donation.",
      });
    } catch (err) {
      console.error("STK push error:", err);
      return NextResponse.json(
        { error: "M-PESA could not be reached right now. Please try again in a moment." },
        { status: 502 }
      );
    }
  }

  // Simulation mode: same real-time UX, no money moves. The checkout ID
  // encodes the start time so the status route can play out the flow.
  return NextResponse.json({
    mode: "simulation",
    checkoutRequestId: `SIM-${Date.now()}-${amount}`,
    message:
      "Simulation: in live mode an M-PESA PIN prompt appears on your phone now. Completing setup requires Safaricom Daraja credentials.",
  });
}
