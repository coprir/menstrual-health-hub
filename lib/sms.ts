// SMS via Africa's Talking (the Kenya-standard gateway) with optional
// Upstash Redis persistence for scheduled period reminders.
// Real mode when AT_USERNAME + AT_API_KEY are set; simulation otherwise.

export function smsConfigured(): boolean {
  return Boolean(process.env.AT_USERNAME && process.env.AT_API_KEY);
}

export function redisConfigured(): boolean {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

const AT_BASE =
  process.env.AT_USERNAME === "sandbox"
    ? "https://api.sandbox.africastalking.com"
    : "https://api.africastalking.com";

export async function sendSms(msisdn: string, message: string): Promise<{ ok: boolean; detail: string }> {
  const params = new URLSearchParams({
    username: process.env.AT_USERNAME!,
    to: `+${msisdn}`,
    message,
  });
  if (process.env.AT_SENDER_ID) params.set("from", process.env.AT_SENDER_ID);

  const res = await fetch(`${AT_BASE}/version1/messaging`, {
    method: "POST",
    headers: {
      apiKey: process.env.AT_API_KEY!,
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });
  const data = await res.json().catch(() => null);
  const recipient = data?.SMSMessageData?.Recipients?.[0];
  if (recipient && (recipient.status === "Success" || recipient.statusCode === 101)) {
    return { ok: true, detail: recipient.status };
  }
  return { ok: false, detail: recipient?.status || data?.SMSMessageData?.Message || `HTTP ${res.status}` };
}

// ---------- Upstash Redis REST helpers (no SDK needed) ----------

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

export interface SmsSubscription {
  phone: string; // 2547XXXXXXXX
  nextDate: string; // ISO date of next predicted period start
  cycleLen: number;
  lang: "en" | "sw";
}

export async function saveSubscription(sub: SmsSubscription): Promise<void> {
  await redis(["SADD", "sms:subs", sub.phone]);
  await redis(["SET", `sms:sub:${sub.phone}`, JSON.stringify(sub)]);
}

export async function removeSubscription(phone: string): Promise<void> {
  await redis(["SREM", "sms:subs", phone]);
  await redis(["DEL", `sms:sub:${phone}`]);
}

export async function listSubscriptions(): Promise<SmsSubscription[]> {
  const phones = (await redis(["SMEMBERS", "sms:subs"])) as string[];
  const subs: SmsSubscription[] = [];
  for (const p of phones || []) {
    const raw = (await redis(["GET", `sms:sub:${p}`])) as string | null;
    if (raw) {
      try {
        subs.push(JSON.parse(raw));
      } catch {}
    }
  }
  return subs;
}

export function reminderText(daysAway: number, dateStr: string, lang: "en" | "sw"): string {
  // Deliberately discreet wording — no health terms, no names.
  if (lang === "sw") {
    return daysAway <= 0
      ? `Habari dada! Kumbuka kubeba vifaa vyako wiki hii. Tarehe inayotarajiwa: ${dateStr}. - MH Hub Kenya`
      : `Habari dada! Siku ${daysAway} zimebaki (${dateStr}). Kumbuka kubeba vifaa vyako. - MH Hub Kenya`;
  }
  return daysAway <= 0
    ? `Hi! A gentle reminder to carry your kit this week (expected: ${dateStr}). - MH Hub Kenya`
    : `Hi! ${daysAway} days to go (${dateStr}) - a gentle reminder to carry your kit. - MH Hub Kenya`;
}
