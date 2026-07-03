"use client";

import { useEffect, useState } from "react";

interface TrackerData {
  lastStart: string;
  cycleLen: number;
  periodLen: number;
}

const DAY = 86400000;
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function classifyDay(date: Date, d: TrackerData): "period" | "fertile" | "ovulation" | "pms" | null {
  const start = new Date(d.lastStart + "T00:00:00");
  const diff = Math.floor((date.getTime() - start.getTime()) / DAY);
  if (diff < 0) return null;
  const dayInCycle = ((diff % d.cycleLen) + d.cycleLen) % d.cycleLen; // 0-indexed
  const ovu = d.cycleLen - 14;
  if (dayInCycle < d.periodLen) return "period";
  if (dayInCycle === ovu) return "ovulation";
  if (dayInCycle >= ovu - 4 && dayInCycle <= ovu + 1) return "fertile";
  if (dayInCycle >= d.cycleLen - 4) return "pms";
  return null;
}

function MonthGrid({ year, month, data }: { year: number; month: number; data: TrackerData }) {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const cells: (Date | null)[] = [
    ...Array(startWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];

  const cls = {
    period: "bg-coral-500 text-white",
    fertile: "bg-green-200 text-green-900 dark:bg-green-800 dark:text-green-100",
    ovulation: "bg-green-600 text-white",
    pms: "bg-plum-200 text-plum-900 dark:bg-plum-800 dark:text-plum-100",
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-md dark:bg-plum-950/60">
      <p className="text-center font-extrabold text-plum-950 dark:text-cream-50">{monthNames[month]} {year}</p>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-plum-400">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((date, i) => {
          if (!date) return <span key={i} />;
          const k = classifyDay(date, data);
          const isToday = date.toDateString() === today.toDateString();
          return (
            <span
              key={i}
              className={`grid aspect-square place-items-center rounded-full text-xs font-bold ${k ? cls[k] : "text-plum-700 dark:text-plum-300"} ${isToday ? "ring-2 ring-coral-600 ring-offset-1 dark:ring-offset-plum-950" : ""}`}
              title={k ?? undefined}
            >
              {date.getDate()}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function TrackerPage() {
  const [data, setData] = useState<TrackerData | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState({ lastStart: "", cycleLen: 28, periodLen: 5 });
  const [smsPhone, setSmsPhone] = useState("");
  const [smsState, setSmsState] = useState<{ busy: boolean; msg: string; ok: boolean }>({ busy: false, msg: "", ok: false });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mhh-tracker");
      if (saved) setData(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  const save = () => {
    if (!form.lastStart) return;
    const d: TrackerData = { lastStart: form.lastStart, cycleLen: Number(form.cycleLen), periodLen: Number(form.periodLen) };
    localStorage.setItem("mhh-tracker", JSON.stringify(d));
    setData(d);
  };

  const clear = () => {
    localStorage.removeItem("mhh-tracker");
    setData(null);
  };

  const now = new Date();
  let prediction: { next: Date; daysAway: number } | null = null;
  if (data) {
    const start = new Date(data.lastStart + "T00:00:00");
    const diff = Math.floor((now.getTime() - start.getTime()) / DAY);
    const intoCycle = ((diff % data.cycleLen) + data.cycleLen) % data.cycleLen;
    const daysAway = (data.cycleLen - intoCycle) % data.cycleLen;
    prediction = { next: new Date(now.getTime() + daysAway * DAY), daysAway };
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">🗓️ Secure Period Tracker</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Everything stays <strong>on your device</strong> — nothing is uploaded, ever. Works offline. Delete it any time with one tap.
      </p>

      {!loaded ? null : !data ? (
        <div className="mt-8 max-w-md rounded-3xl bg-white p-7 shadow-lg dark:bg-plum-950/60">
          <h2 className="font-extrabold text-plum-950 dark:text-cream-50">Set up in 20 seconds</h2>
          <label className="mt-4 block text-sm font-bold text-plum-800 dark:text-plum-200" htmlFor="ls">First day of your last period</label>
          <input id="ls" type="date" value={form.lastStart} onChange={(e) => setForm({ ...form, lastStart: e.target.value })} className="mt-1.5 w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" />
          <label className="mt-4 block text-sm font-bold text-plum-800 dark:text-plum-200" htmlFor="cl">Average cycle length: {form.cycleLen} days</label>
          <input id="cl" type="range" min={21} max={35} value={form.cycleLen} onChange={(e) => setForm({ ...form, cycleLen: Number(e.target.value) })} className="w-full accent-plum-600" />
          <label className="mt-4 block text-sm font-bold text-plum-800 dark:text-plum-200" htmlFor="pl">Period length: {form.periodLen} days</label>
          <input id="pl" type="range" min={2} max={8} value={form.periodLen} onChange={(e) => setForm({ ...form, periodLen: Number(e.target.value) })} className="w-full accent-coral-500" />
          <button onClick={save} disabled={!form.lastStart} className="mt-6 w-full rounded-2xl bg-gradient-to-r from-coral-500 to-plum-600 py-3 font-bold text-white shadow-lg transition hover:scale-[1.01] disabled:opacity-40">
            Start tracking privately
          </button>
        </div>
      ) : (
        <>
          {prediction && (
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-gradient-to-br from-coral-500 to-coral-600 p-6 text-white">
                <p className="text-sm font-bold uppercase tracking-wide text-coral-100">Next period</p>
                <p className="mt-1 text-3xl font-extrabold">{prediction.daysAway === 0 ? "Today" : `${prediction.daysAway} day${prediction.daysAway === 1 ? "" : "s"}`}</p>
                <p className="mt-1 text-sm text-coral-100">{prediction.next.toDateString()}</p>
              </div>
              <div className="glass neu rounded-3xl p-6">
                <p className="text-sm font-bold uppercase tracking-wide text-plum-500 dark:text-plum-400">Cycle settings</p>
                <p className="mt-1 font-extrabold text-plum-950 dark:text-cream-50">{data.cycleLen}-day cycle · {data.periodLen}-day period</p>
                <button onClick={clear} className="mt-3 text-sm font-bold text-coral-600 hover:underline">🗑️ Delete my data</button>
              </div>
              <div className="glass neu rounded-3xl p-6">
                <p className="text-sm font-bold uppercase tracking-wide text-plum-500 dark:text-plum-400">📲 SMS reminders</p>
                <p className="mt-1 text-xs text-plum-600 dark:text-plum-300">
                  A discreet SMS 2 days before your expected date — no health words, no names. Reply STOP anytime.
                </p>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (smsState.busy || !prediction) return;
                    setSmsState({ busy: true, msg: "", ok: false });
                    try {
                      const res = await fetch("/api/sms/subscribe", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          phone: smsPhone,
                          nextDate: prediction.next.toISOString().slice(0, 10),
                          cycleLen: data.cycleLen,
                          lang: "en",
                        }),
                      });
                      const resp = await res.json();
                      setSmsState({ busy: false, ok: res.ok && (resp.sent || resp.mode === "simulation"), msg: resp.message || resp.error || "Something went wrong." });
                    } catch {
                      setSmsState({ busy: false, ok: false, msg: "Network error — try again." });
                    }
                  }}
                >
                  <input
                    type="tel"
                    value={smsPhone}
                    onChange={(e) => setSmsPhone(e.target.value)}
                    placeholder="07XX XXX XXX"
                    aria-label="Phone number for SMS reminders"
                    className="min-w-0 flex-1 rounded-xl border border-plum-200 px-3 py-2 text-sm dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50"
                  />
                  <button
                    type="submit"
                    disabled={smsState.busy || !smsPhone}
                    className="cursor-pointer rounded-xl bg-plum-600 px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-plum-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {smsState.busy ? "…" : "Remind me"}
                  </button>
                </form>
                {smsState.msg && (
                  <p className={`mt-2 text-xs font-semibold ${smsState.ok ? "text-green-700 dark:text-green-400" : "text-coral-700 dark:text-coral-400"}`}>
                    {smsState.ok ? "✅ " : "⚠️ "}{smsState.msg}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((off) => {
              const m = new Date(now.getFullYear(), now.getMonth() + off, 1);
              return <MonthGrid key={off} year={m.getFullYear()} month={m.getMonth()} data={data} />;
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 rounded-2xl bg-white p-4 text-xs font-bold text-plum-800 shadow dark:bg-plum-950/60 dark:text-plum-200">
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-coral-500" /> Period</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-green-200 dark:bg-green-800" /> Fertile window (estimate)</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-green-600" /> Est. ovulation</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-plum-200 dark:bg-plum-800" /> PMS window</span>
          </div>

          <p className="mt-5 rounded-2xl bg-cream-100 p-4 text-xs text-plum-600 dark:bg-plum-900/40 dark:text-plum-300">
            ⚠️ Predictions are estimates for planning, especially with irregular cycles — they are NOT reliable contraception. Cycles shift with stress, travel and illness; that's normal.
          </p>
        </>
      )}
    </div>
  );
}
