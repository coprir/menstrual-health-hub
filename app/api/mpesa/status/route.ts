import { NextRequest, NextResponse } from "next/server";
import { mpesaConfigured, stkQuery } from "@/lib/mpesa";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let id = "";
  try {
    const body = await req.json();
    id = String(body.checkoutRequestId || "");
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!id) return NextResponse.json({ error: "checkoutRequestId required" }, { status: 400 });

  // Simulated transactions complete ~8 seconds after initiation
  if (id.startsWith("SIM-")) {
    const [, ts, amount] = id.split("-");
    const started = Number(ts);
    if (!Number.isFinite(started)) {
      return NextResponse.json({ state: "failed", reason: "Unknown transaction" });
    }
    if (Date.now() - started < 8000) {
      return NextResponse.json({ state: "pending", mode: "simulation" });
    }
    return NextResponse.json({
      state: "success",
      mode: "simulation",
      receipt: `SIM${String(started).slice(-8)}`,
      amount: Number(amount) || undefined,
    });
  }

  if (!mpesaConfigured()) {
    return NextResponse.json({ state: "failed", reason: "M-PESA not configured" });
  }

  try {
    const status = await stkQuery(id);
    return NextResponse.json({ ...status, mode: "live" });
  } catch (err) {
    console.error("STK query error:", err);
    // Report pending rather than failing hard — the client keeps polling
    return NextResponse.json({ state: "pending", mode: "live" });
  }
}
