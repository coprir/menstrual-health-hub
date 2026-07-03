"use client";

import Link from "next/link";
import { emergencyContacts } from "@/lib/data/services";

const urgent = [
  {
    emoji: "🩸",
    title: "Very heavy bleeding",
    signs: ["Soaking a pad or tampon every hour for 2+ hours", "Clots larger than a bottle top repeatedly", "Feeling faint, dizzy, or a racing heart"],
    action: "Go to a health facility TODAY. While travelling: lie down if dizzy, drink fluids, and bring a record of how many pads you've used.",
  },
  {
    emoji: "🤒",
    title: "Severe pain with fever",
    signs: ["Pelvic pain plus fever or chills", "Foul-smelling discharge", "Pain with vomiting that won't stop"],
    action: "Same-day care — this can signal infection (PID) or, with tampon use, toxic shock syndrome. Remove any tampon and seek care immediately.",
  },
  {
    emoji: "🤰",
    title: "Missed period + pain",
    signs: ["Positive or possible pregnancy with sudden one-sided pain", "Shoulder-tip pain, fainting", "Bleeding in early pregnancy"],
    action: "EMERGENCY — a possible ectopic pregnancy is life-threatening. Call 999/112 or get to a hospital immediately.",
  },
  {
    emoji: "💔",
    title: "Sexual violence",
    signs: ["Any forced or coerced sexual contact, at any age"],
    action: "You are not to blame. Go to any public hospital's GBV recovery centre within 72 hours (free treatment incl. HIV prevention). Call 1195 (free, 24/7) or Childline 116 if under 18.",
  },
];

const watchful = [
  ["Pain that makes you miss school/work monthly", "Book a clinic visit — could be endometriosis or fibroids. Bring a 2–3 cycle symptom diary."],
  ["No period for 3+ months (not pregnant)", "Clinic visit — thyroid, stress, weight change and PCOS are common, treatable causes."],
  ["Bleeding between periods or after sex", "Get checked within the month — usually benign but needs ruling out."],
  ["Periods suddenly much heavier than your normal", "Iron-rich diet now, clinic check soon; mention fatigue or dizziness."],
  ["No first period by age 16", "A gentle check-up — usually just a late bloomer, occasionally hormonal."],
];

export default function EmergencyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-[2rem] bg-gradient-to-br from-coral-600 to-coral-700 p-8 text-white">
        <h1 className="text-3xl font-extrabold sm:text-4xl">🆘 Emergency Help & Guidance</h1>
        <p className="mt-3 max-w-2xl text-coral-50">
          Most period problems are not emergencies — but some are. This page tells you which is which, clearly and without panic.
        </p>
        <p className="mt-4 inline-block rounded-2xl bg-white/20 px-5 py-2.5 font-extrabold">
          Life-threatening emergency? Call <a href="tel:999" className="underline">999</a> or <a href="tel:112" className="underline">112</a> now — free from any phone.
        </p>
      </div>

      {/* Hotlines */}
      <h2 className="mt-10 text-2xl font-extrabold text-plum-950 dark:text-cream-50">📞 Free hotlines (tap to call)</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {emergencyContacts.map((c, i) => (
          <a key={i} href={`tel:${c.number.replace(/[^\d+]/g, "").slice(0, 12) || "999"}`} className="rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:bg-plum-950/60">
            <p className="text-2xl font-extrabold text-coral-600">{c.number}</p>
            <p className="mt-1 font-bold text-plum-950 dark:text-cream-50">{c.name}</p>
            <p className="mt-1 text-xs text-plum-600 dark:text-plum-300">{c.desc}</p>
          </a>
        ))}
      </div>

      {/* Urgent situations */}
      <h2 className="mt-12 text-2xl font-extrabold text-plum-950 dark:text-cream-50">🚨 Seek care today if…</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {urgent.map((u, i) => (
          <div key={i} className="rounded-3xl border-2 border-coral-200 bg-white p-6 shadow-md dark:border-coral-900 dark:bg-plum-950/60">
            <p className="text-3xl">{u.emoji}</p>
            <h3 className="mt-2 text-lg font-extrabold text-plum-950 dark:text-cream-50">{u.title}</h3>
            <ul className="mt-2 space-y-1 text-sm text-plum-700 dark:text-plum-300">
              {u.signs.map((s, j) => <li key={j}>• {s}</li>)}
            </ul>
            <p className="mt-3 rounded-2xl bg-coral-50 p-3 text-sm font-semibold text-coral-800 dark:bg-coral-900/25 dark:text-coral-300">→ {u.action}</p>
          </div>
        ))}
      </div>

      {/* Watchful waiting */}
      <h2 className="mt-12 text-2xl font-extrabold text-plum-950 dark:text-cream-50">🟡 Not an emergency — but book a visit</h2>
      <div className="mt-4 overflow-hidden rounded-3xl bg-white shadow-md dark:bg-plum-950/60">
        {watchful.map(([sign, action], i) => (
          <div key={i} className={`grid gap-2 p-5 sm:grid-cols-2 ${i % 2 ? "bg-cream-50/60 dark:bg-plum-900/20" : ""}`}>
            <p className="font-bold text-plum-950 dark:text-cream-50">{sign}</p>
            <p className="text-sm text-plum-700 dark:text-plum-300">{action}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link href="/directory" className="rounded-2xl bg-plum-600 px-5 py-3.5 text-center font-bold text-white transition hover:bg-plum-700">
          📍 Find a clinic near you
        </Link>
        <Link href="/learn/pain-red-flags" className="glass rounded-2xl px-5 py-3.5 text-center font-bold text-plum-900 dark:text-plum-100">
          🚩 Read: Menstrual pain red flags
        </Link>
      </div>

      <p className="mt-8 rounded-2xl bg-cream-100 p-4 text-xs text-plum-600 dark:bg-plum-900/40 dark:text-plum-300">
        This guidance is educational and based on WHO and Kenyan Ministry of Health advice. It never replaces in-person medical assessment — when in doubt, go to a facility.
      </p>
    </div>
  );
}
