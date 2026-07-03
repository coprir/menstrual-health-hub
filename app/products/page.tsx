"use client";

import { useState } from "react";
import { products, quiz } from "@/lib/data/products";
import { useApp } from "@/lib/app-context";

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span aria-label={`${label}: ${n} out of 5`} title={`${n}/5`}>
      {"●".repeat(n)}
      <span className="opacity-25">{"●".repeat(5 - n)}</span>
    </span>
  );
}

function ProductQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const done = step >= quiz.length;

  const pick = (optScores: Record<string, number>) => {
    const next = { ...scores };
    for (const [k, v] of Object.entries(optScores)) next[k] = (next[k] || 0) + v;
    setScores(next);
    setStep(step + 1);
  };

  const winner = done
    ? products.reduce((best, p) => ((scores[p.id] || 0) > (scores[best.id] || 0) ? p : best), products[0])
    : null;
  const ranked = done ? [...products].sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0)) : [];

  return (
    <div className="glass neu rounded-[2rem] p-6 lg:p-8" id="quiz">
      <h2 className="text-2xl font-extrabold text-plum-950 dark:text-cream-50">🧭 Which product is right for me?</h2>
      {!done ? (
        <>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-plum-100 dark:bg-plum-900">
            <div className="h-full rounded-full bg-gradient-to-r from-coral-500 to-plum-600 transition-all" style={{ width: `${(step / quiz.length) * 100}%` }} />
          </div>
          <p className="mt-4 text-sm font-bold text-plum-600 dark:text-plum-300">Question {step + 1} of {quiz.length}</p>
          <p className="mt-1 text-lg font-extrabold text-plum-950 dark:text-cream-50">{quiz[step].q}</p>
          <div className="mt-4 grid gap-3">
            {quiz[step].options.map((o, i) => (
              <button
                key={i}
                onClick={() => pick(o.scores)}
                className="rounded-2xl bg-white px-5 py-3.5 text-left font-semibold text-plum-900 shadow transition hover:-translate-y-0.5 hover:bg-plum-50 hover:shadow-md dark:bg-plum-950/70 dark:text-plum-100 dark:hover:bg-plum-900"
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4">
          <div className="rounded-3xl bg-gradient-to-br from-plum-600 to-coral-600 p-6 text-white">
            <p className="text-sm font-bold uppercase tracking-wide text-plum-100">Your best match</p>
            <p className="mt-1 text-3xl font-extrabold">{winner!.emoji} {winner!.name}</p>
            <p className="mt-2 text-sm text-plum-100">{winner!.monthlyCostKes} / month · Beginner-friendliness <Stars n={winner!.beginnerFriendly} label="beginner friendliness" /></p>
          </div>
          <p className="mt-4 text-sm font-bold text-plum-800 dark:text-plum-200">Full ranking for you:</p>
          <ol className="mt-2 space-y-1.5 text-sm text-plum-800 dark:text-plum-200">
            {ranked.map((p, i) => (
              <li key={p.id} className="flex justify-between rounded-xl bg-white/70 px-4 py-2 dark:bg-plum-950/50">
                <span>{i + 1}. {p.emoji} {p.name}</span>
                <span className="font-bold text-plum-500 dark:text-plum-400">{scores[p.id] || 0} pts</span>
              </li>
            ))}
          </ol>
          <button
            onClick={() => { setStep(0); setScores({}); }}
            className="mt-4 rounded-2xl bg-plum-600 px-5 py-2.5 font-bold text-white transition hover:bg-plum-700"
          >
            ↺ Retake quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  const { lang } = useApp();
  const [openGuide, setOpenGuide] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">
        🧺 {lang === "sw" ? "Kituo cha Taarifa za Bidhaa" : "Period Product Information Hub"}
      </h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        {lang === "sw"
          ? "Ulinganisho wa kweli, bila upendeleo — bei halisi za Kenya, usalama, na mazingira."
          : "Honest, unbiased comparisons of every option available in Kenya — real prices in KES, safety facts, sustainability, and step-by-step guides. We sell nothing."}
      </p>

      {/* Comparison table */}
      <div className="rise rise-2 mt-8 overflow-x-auto rounded-3xl bg-white shadow-lg dark:bg-plum-950/60">
        <table className="w-full min-w-[760px] text-sm">
          <caption className="sr-only">Comparison of period products available in Kenya</caption>
          <thead>
            <tr className="bg-gradient-to-r from-plum-600 to-plum-700 text-left text-white">
              <th className="px-5 py-4 font-extrabold">Product</th>
              <th className="px-4 py-4 font-extrabold">Monthly cost</th>
              <th className="px-4 py-4 font-extrabold">Upfront</th>
              <th className="px-4 py-4 font-extrabold">Lifespan</th>
              <th className="px-4 py-4 font-extrabold">Eco 🌍</th>
              <th className="px-4 py-4 font-extrabold">Beginner 💚</th>
              <th className="px-4 py-4 font-extrabold">Availability</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className={`border-t border-plum-100 dark:border-plum-900 ${i % 2 ? "bg-cream-50/60 dark:bg-plum-900/20" : ""}`}>
                <td className="px-5 py-4 font-extrabold text-plum-950 dark:text-cream-50">{p.emoji} {p.name}</td>
                <td className="px-4 py-4 font-bold text-coral-700 dark:text-coral-400">{p.monthlyCostKes}</td>
                <td className="px-4 py-4 text-plum-800 dark:text-plum-200">{p.upfrontKes}</td>
                <td className="px-4 py-4 text-plum-800 dark:text-plum-200">{p.lifespan}</td>
                <td className="px-4 py-4 text-green-600"><Stars n={p.sustainability} label="sustainability" /></td>
                <td className="px-4 py-4 text-plum-600 dark:text-plum-300"><Stars n={p.beginnerFriendly} label="beginner friendliness" /></td>
                <td className="px-4 py-4 text-xs text-plum-700 dark:text-plum-300">{p.availability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ProductQuiz />
        <div className="glass neu rounded-[2rem] p-6 lg:p-8">
          <h2 className="text-2xl font-extrabold text-plum-950 dark:text-cream-50">🎬 Educational videos</h2>
          <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">Short, low-data explainer animations (demo placeholders — final videos stream in under 2MB each).</p>
          <div className="mt-4 grid gap-3">
            {["How to use a menstrual cup — 90 seconds", "Washing & sun-drying reusable pads", "First period? Your 2-minute starter kit", "Pads vs cups vs underwear: real costs over 5 years"].map((v, i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow dark:bg-plum-950/70">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-coral-500 to-plum-600 text-xl text-white">▶</span>
                <p className="font-semibold text-plum-900 dark:text-plum-100">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail cards */}
      <h2 className="mt-14 text-2xl font-extrabold text-plum-950 dark:text-cream-50">Every product, in depth</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {products.map((p) => (
          <div key={p.id} className="rounded-3xl bg-white p-6 shadow-md dark:bg-plum-950/60">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">{p.emoji} {p.name} <span className="block text-sm font-semibold text-plum-500 dark:text-plum-400">{p.nameSw}</span></h3>
              <span className="shrink-0 rounded-full bg-coral-100 px-3 py-1 text-xs font-extrabold text-coral-700 dark:bg-coral-900/40 dark:text-coral-300">{p.monthlyCostKes}/mo</span>
            </div>
            <p className="mt-2 text-xs font-bold text-plum-600 dark:text-plum-300">👥 {p.ageGroups}</p>
            <p className="mt-1 text-xs text-plum-600 dark:text-plum-300">🌍 {p.environment}</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-extrabold text-green-700 dark:text-green-400">✅ Pros</p>
                <ul className="mt-1.5 space-y-1 text-sm text-plum-800 dark:text-plum-200">
                  {p.pros.map((x, i) => <li key={i}>• {x}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-sm font-extrabold text-coral-700 dark:text-coral-400">⚠️ Cons</p>
                <ul className="mt-1.5 space-y-1 text-sm text-plum-800 dark:text-plum-200">
                  {p.cons.map((x, i) => <li key={i}>• {x}</li>)}
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-cream-100 p-4 dark:bg-plum-900/40">
              <p className="text-sm font-extrabold text-plum-900 dark:text-plum-100">🛡️ Safety</p>
              <ul className="mt-1.5 space-y-1 text-xs text-plum-800 dark:text-plum-200">
                {p.safety.map((x, i) => <li key={i}>• {x}</li>)}
              </ul>
            </div>

            <button
              onClick={() => setOpenGuide(openGuide === p.id ? null : p.id)}
              className="mt-4 w-full rounded-2xl bg-plum-600 px-5 py-2.5 font-bold text-white transition hover:bg-plum-700"
              aria-expanded={openGuide === p.id}
            >
              {openGuide === p.id ? "Hide" : "Show"} step-by-step guide
            </button>
            {openGuide === p.id && (
              <ol className="mt-4 space-y-2">
                {p.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm text-plum-800 dark:text-plum-200">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral-500 text-xs font-extrabold text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
