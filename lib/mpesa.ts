// Safaricom Daraja (M-PESA) integration — Lipa na M-PESA Online (STK Push).
// Runs in REAL mode when MPESA_CONSUMER_KEY/SECRET/SHORTCODE/PASSKEY are set;
// otherwise the API routes fall back to a clearly-labelled simulation so the
// donation flow stays fully usable end-to-end.

const BASE =
  process.env.MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

export function mpesaConfigured(): boolean {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
      process.env.MPESA_CONSUMER_SECRET &&
      process.env.MPESA_SHORTCODE &&
      process.env.MPESA_PASSKEY
  );
}

// Daraja expects EAT (UTC+3) timestamps in YYYYMMDDHHmmss
function darajaTimestamp(): string {
  const eat = new Date(Date.now() + 3 * 3600 * 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    `${eat.getUTCFullYear()}${p(eat.getUTCMonth() + 1)}${p(eat.getUTCDate())}` +
    `${p(eat.getUTCHours())}${p(eat.getUTCMinutes())}${p(eat.getUTCSeconds())}`
  );
}

async function getAccessToken(): Promise<string> {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");
  const res = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Daraja auth failed: ${res.status}`);
  const data = await res.json();
  return data.access_token;
}

export interface StkPushResult {
  merchantRequestId: string;
  checkoutRequestId: string;
  responseDescription: string;
}

export async function stkPush(
  phone: string,
  amount: number,
  accountRef: string
): Promise<StkPushResult> {
  const token = await getAccessToken();
  const timestamp = darajaTimestamp();
  const shortcode = process.env.MPESA_SHORTCODE!;
  const password = Buffer.from(
    `${shortcode}${process.env.MPESA_PASSKEY}${timestamp}`
  ).toString("base64");
  const callbackUrl =
    process.env.MPESA_CALLBACK_URL ||
    "https://menstrual-health-hub.vercel.app/api/mpesa/callback";

  const res = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(amount),
      PartyA: phone,
      PartyB: shortcode,
      PhoneNumber: phone,
      CallBackURL: callbackUrl,
      AccountReference: accountRef.slice(0, 12),
      TransactionDesc: "MH Hub Kenya donation",
    }),
  });
  const data = await res.json();
  if (data.ResponseCode !== "0") {
    throw new Error(data.errorMessage || data.ResponseDescription || "STK push failed");
  }
  return {
    merchantRequestId: data.MerchantRequestID,
    checkoutRequestId: data.CheckoutRequestID,
    responseDescription: data.ResponseDescription,
  };
}

export type StkStatus =
  | { state: "pending" }
  | { state: "success"; receipt?: string }
  | { state: "failed"; reason: string };

export async function stkQuery(checkoutRequestId: string): Promise<StkStatus> {
  const token = await getAccessToken();
  const timestamp = darajaTimestamp();
  const shortcode = process.env.MPESA_SHORTCODE!;
  const password = Buffer.from(
    `${shortcode}${process.env.MPESA_PASSKEY}${timestamp}`
  ).toString("base64");

  const res = await fetch(`${BASE}/mpesa/stkpushquery/v1/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    }),
  });
  const data = await res.json();

  // While the customer is still entering their PIN, Daraja returns an error
  // payload with code 500.001.1001 ("transaction is being processed").
  if (data.errorCode === "500.001.1001") return { state: "pending" };
  if (data.errorCode) return { state: "failed", reason: data.errorMessage || "Query failed" };

  const code = String(data.ResultCode);
  if (code === "0") return { state: "success" };
  const reasons: Record<string, string> = {
    "1032": "You cancelled the request on your phone.",
    "1037": "The M-PESA prompt timed out — no PIN was entered.",
    "1": "Insufficient M-PESA balance.",
    "2001": "Wrong PIN entered.",
  };
  return { state: "failed", reason: reasons[code] || data.ResultDesc || "Payment failed" };
}
