"use client";

import { useRef, useState } from "react";

type PayState =
  | { step: "idle" }
  | { step: "sending" }
  | { step: "prompt"; mode: string; note: string }
  | { step: "success"; receipt?: string; mode: string }
  | { step: "failed"; reason: string };

const stories = [
  {
    quote: "Our school started a girls' club with the toolkit. Attendance in Form 2 went from girls missing 3–4 days a month to almost none. The boys' session changed everything — the teasing just stopped.",
    who: "Deputy Head Teacher, secondary school, Homa Bay (demo story)",
    emoji: "🏫",
  },
  {
    quote: "I got a menstrual cup through a community programme in 2024. I have saved over KES 7,000 since, and I never worry about market days again.",
    who: "Mama mboga & mother of three, Kisumu (demo story)",
    emoji: "💚",
  },
  {
    quote: "I asked my first question here anonymously because I could never say it out loud. A real nurse answered me kindly in a day. I cried — then I showed my little sister.",
    who: "Student, 16, Nakuru (demo story)",
    emoji: "💜",
  },
];

const impact = [
  { v: "KES 120", l: "keeps one girl in school for a month" },
  { v: "KES 1,400", l: "a full school year of dignity for one girl" },
  { v: "KES 2,500", l: "one menstrual cup + training = 10 years covered" },
  { v: "KES 15,000", l: "a whole classroom education session, incl. materials" },
];

export default function GetInvolvedPage() {
  const [msg, setMsg] = useState("");
  const [amount, setAmount] = useState<number | null>(1400);
  const [customAmount, setCustomAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [pay, setPay] = useState<PayState>({ step: "idle" });
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const effectiveAmount = customAmount ? Number(customAmount) : amount || 0;

  const donate = async () => {
    if (pay.step === "sending" || pay.step === "prompt") return;
    setPay({ step: "sending" });
    try {
      const res = await fetch("/api/mpesa/stkpush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, amount: effectiveAmount }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPay({ step: "failed", reason: data.error || "Something went wrong." });
        return;
      }
      setPay({ step: "prompt", mode: data.mode, note: data.message });

      const startedAt = Date.now();
      pollRef.current = setInterval(async () => {
        if (Date.now() - startedAt > 120000) {
          if (pollRef.current) clearInterval(pollRef.current);
          setPay({ step: "failed", reason: "The M-PESA prompt timed out. Please try again." });
          return;
        }
        try {
          const sr = await fetch("/api/mpesa/status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ checkoutRequestId: data.checkoutRequestId }),
          });
          const status = await sr.json();
          if (status.state === "success") {
            if (pollRef.current) clearInterval(pollRef.current);
            setPay({ step: "success", receipt: status.receipt, mode: status.mode });
          } else if (status.state === "failed") {
            if (pollRef.current) clearInterval(pollRef.current);
            setPay({ step: "failed", reason: status.reason || "Payment failed." });
          }
        } catch {
          // transient network error — keep polling
        }
      }, 3000);
    } catch {
      setPay({ step: "failed", reason: "Network error — check your connection and try again." });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">💜 Get Involved</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Donate, volunteer, apply for a scholarship, or share your story. Every shilling and every hour goes toward one goal: no girl out of school because of her period.
      </p>

      {msg && <p className="mt-5 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-800 dark:bg-green-900/30 dark:text-green-300">{msg}</p>}

      {/* Donate */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-gradient-to-br from-coral-500 to-plum-700 p-8 text-white">
          <h2 className="text-2xl font-extrabold">🎁 Donation portal</h2>
          <p className="mt-2 text-sm text-coral-50">Transparent impact pricing — you always know exactly what your donation does.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {impact.map((x, i) => {
              const val = Number(x.v.replace(/\D/g, ""));
              return (
                <button
                  key={i}
                  onClick={() => setAmount(val)}
                  className={`rounded-2xl p-4 text-left transition ${amount === val ? "bg-white text-plum-800 shadow-lg" : "bg-white/15 text-white hover:bg-white/25"}`}
                >
                  <p className="text-lg font-extrabold">{x.v}</p>
                  <p className={`mt-1 text-xs ${amount === val ? "text-plum-600" : "text-coral-50"}`}>{x.l}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-5 space-y-3">
            <input
              inputMode="numeric"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value.replace(/\D/g, ""))}
              placeholder="Or enter another amount (KES)"
              aria-label="Custom amount in Kenyan shillings"
              className="w-full rounded-2xl border-0 bg-white/95 px-4 py-3 text-plum-900 placeholder:text-plum-400"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="M-PESA phone number, e.g. 0712 345 678"
              aria-label="M-PESA phone number"
              className="w-full rounded-2xl border-0 bg-white/95 px-4 py-3 text-plum-900 placeholder:text-plum-400"
            />
            <button
              onClick={donate}
              disabled={pay.step === "sending" || pay.step === "prompt" || !phone || effectiveAmount < 1}
              className="w-full cursor-pointer rounded-2xl bg-white py-3.5 font-extrabold text-plum-800 transition-transform duration-200 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pay.step === "sending"
                ? "Sending M-PESA request…"
                : pay.step === "prompt"
                ? "Waiting for your PIN…"
                : `Donate KES ${effectiveAmount.toLocaleString()} via M-PESA`}
            </button>
          </div>

          {pay.step === "prompt" && (
            <div className="mt-4 rounded-2xl bg-white/15 p-4 text-sm">
              <p className="flex items-center gap-2 font-bold">
                <span className="pulse-soft inline-block h-2.5 w-2.5 rounded-full bg-green-300" aria-hidden />
                {pay.mode === "live" ? "STK push sent — check your phone" : "Simulation running"}
              </p>
              <p className="mt-1 text-coral-100">{pay.note}</p>
            </div>
          )}
          {pay.step === "success" && (
            <div className="mt-4 rounded-2xl bg-green-500/25 p-4 text-sm">
              <p className="font-extrabold">✅ Asante sana! Donation received.</p>
              <p className="mt-1 text-green-50">
                {pay.receipt && <>Receipt: <strong>{pay.receipt}</strong>. </>}
                {pay.mode === "simulation"
                  ? "This was a simulated transaction — no money moved. Live payments switch on when Daraja credentials are configured."
                  : "An M-PESA confirmation SMS is on its way to your phone."}
              </p>
              <button onClick={() => setPay({ step: "idle" })} className="mt-2 cursor-pointer text-xs font-bold underline">
                Make another donation
              </button>
            </div>
          )}
          {pay.step === "failed" && (
            <div className="mt-4 rounded-2xl bg-white/20 p-4 text-sm">
              <p className="font-extrabold">Payment not completed</p>
              <p className="mt-1 text-coral-100">{pay.reason}</p>
              <button onClick={() => setPay({ step: "idle" })} className="mt-2 cursor-pointer text-xs font-bold underline">
                Try again
              </button>
            </div>
          )}
          <p className="mt-3 text-xs text-coral-100">
            Secured by Safaricom M-PESA (Lipa na M-PESA). Also accepted: sealed product donations at collection points — see the Directory.
          </p>
        </div>

        {/* Volunteer + scholarship */}
        <div className="space-y-6">
          <div id="volunteer" className="rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">🙋 Volunteer signup</h2>
            <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); setMsg("✅ Karibu to the team! (Demo) You'd receive an onboarding pack and county coordinator contact within a week."); }}>
              <input required placeholder="Your name" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Name" />
              <select className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="How would you like to help?">
                <option>Community education sessions</option>
                <option>Moderating the Q&A (training provided)</option>
                <option>Health professional — answer questions</option>
                <option>Translation (Kiswahili & local languages)</option>
                <option>Logistics & distribution</option>
              </select>
              <button className="w-full rounded-2xl bg-plum-600 py-3 font-bold text-white hover:bg-plum-700">Sign up to volunteer</button>
            </form>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">🎓 Scholarships for girls</h2>
            <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">
              Partner-funded bursaries for girls whose schooling is threatened by period poverty — covering fees, products and mentorship. Applications open each term through schools.
            </p>
            <button onClick={() => setMsg("✅ Scholarship interest noted (demo). Applications run through registered schools each term — your head teacher submits the shortlist.")} className="mt-4 rounded-2xl bg-coral-500 px-6 py-2.5 font-bold text-white hover:bg-coral-600">
              Learn about eligibility
            </button>
          </div>
        </div>
      </div>

      {/* Stories */}
      <h2 className="mt-14 text-2xl font-extrabold text-plum-950 dark:text-cream-50">🗣️ Community stories</h2>
      <p className="mt-2 text-sm text-plum-600 dark:text-plum-300">Real change, told by the people living it. Share yours — anonymously if you prefer.</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {stories.map((s, i) => (
          <figure key={i} className="glass neu rounded-3xl p-6">
            <p className="text-3xl">{s.emoji}</p>
            <blockquote className="mt-3 text-sm leading-relaxed text-plum-800 dark:text-plum-200">"{s.quote}"</blockquote>
            <figcaption className="mt-4 text-xs font-bold text-plum-500 dark:text-plum-400">— {s.who}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
        <h3 className="font-extrabold text-plum-950 dark:text-cream-50">✍️ Share your story</h3>
        <form className="mt-3" onSubmit={(e) => { e.preventDefault(); setMsg("✅ Story received (demo). Our editorial team reviews every story with consent checks before anything is published."); }}>
          <textarea rows={4} placeholder="What changed for you, your school, or your community? (You can stay anonymous)" className="w-full rounded-2xl border border-plum-200 px-4 py-3 text-sm dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Your story" />
          <button className="mt-3 rounded-2xl bg-plum-600 px-6 py-2.5 font-bold text-white hover:bg-plum-700">Submit story</button>
        </form>
      </div>

      {/* MH Day campaign */}
      <div className="mt-10 overflow-hidden rounded-[2rem] bg-gradient-to-r from-plum-800 to-coral-700 p-8 text-white">
        <h2 className="text-2xl font-extrabold">📅 Menstrual Hygiene Day — May 28</h2>
        <p className="mt-2 max-w-2xl text-sm text-plum-100">
          Every May 28 the world unites to #EndPeriodPoverty. Our campaign page hosts county event listings, a pledge wall, school challenge leaderboards and shareable graphics — join the movement early.
        </p>
        <button onClick={() => setMsg("✅ You'll be first to know (demo) — campaign pages open 6 weeks before MH Day with event registration and downloadable kits.")} className="mt-4 rounded-2xl bg-white px-6 py-2.5 font-bold text-plum-800 transition hover:scale-[1.02]">
          Notify me for MH Day 2027
        </button>
      </div>
    </div>
  );
}
