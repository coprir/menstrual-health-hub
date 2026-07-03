import { NextRequest, NextResponse } from "next/server";
import {
  smsConfigured,
  redisConfigured,
  sendSms,
  listSubscriptions,
  saveSubscription,
  reminderText,
} from "@/lib/sms";

export const runtime = "nodejs";
export const maxDuration = 60;

// Runs daily via Vercel Cron (see vercel.json). Sends the "2 days before"
// reminder to every subscriber whose predicted date is close, then rolls
// their prediction forward by one cycle once the date passes.
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!redisConfigured() || !smsConfigured()) {
    return NextResponse.json({ ran: false, reason: "SMS or storage not configured" });
  }

  const subs = await listSubscriptions();
  let sent = 0, rolled = 0;
  const today = new Date();

  for (const sub of subs) {
    const next = new Date(sub.nextDate + "T00:00:00Z");
    const daysAway = Math.round((next.getTime() - today.getTime()) / 86400000);

    if (daysAway === 2 || daysAway === 0) {
      const res = await sendSms(sub.phone, reminderText(daysAway, sub.nextDate, sub.lang));
      if (res.ok) sent++;
    }
    if (daysAway < 0) {
      // Roll prediction to the next cycle so reminders continue
      const rolledDate = new Date(next.getTime() + sub.cycleLen * 86400000);
      await saveSubscription({ ...sub, nextDate: rolledDate.toISOString().slice(0, 10) });
      rolled++;
    }
  }

  return NextResponse.json({ ran: true, subscribers: subs.length, sent, rolled });
}
