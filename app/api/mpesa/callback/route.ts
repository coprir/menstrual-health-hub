import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Safaricom Daraja posts the final transaction result here.
// The donation UI polls /api/mpesa/status directly, so this endpoint just
// acknowledges receipt (Daraja retries unless it gets a 200) and logs the
// result for reconciliation.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cb = body?.Body?.stkCallback;
    if (cb) {
      const items = cb.CallbackMetadata?.Item || [];
      const receipt = items.find((i: { Name: string }) => i.Name === "MpesaReceiptNumber")?.Value;
      const amount = items.find((i: { Name: string }) => i.Name === "Amount")?.Value;
      console.log(
        `M-PESA callback: ${cb.CheckoutRequestID} result=${cb.ResultCode} (${cb.ResultDesc})` +
          (receipt ? ` receipt=${receipt} amount=${amount}` : "")
      );
    }
  } catch {
    // Malformed callback — still acknowledge so Daraja stops retrying
  }
  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
