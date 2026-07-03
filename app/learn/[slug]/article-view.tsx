"use client";

import Link from "next/link";
import type { Article } from "@/lib/data/articles";
import { useApp } from "@/lib/app-context";

export default function ArticleView({ article }: { article: Article }) {
  const { lang, t } = useApp();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/learn" className="text-sm font-bold text-plum-600 hover:text-coral-600 dark:text-plum-300">
        ← {lang === "sw" ? "Rudi kwa Maktaba" : "Back to library"}
      </Link>

      <div className="rise mt-4 rounded-[2rem] bg-gradient-to-br from-plum-600 to-coral-600 p-8 text-white">
        <p className="text-5xl" aria-hidden>{article.emoji}</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{lang === "sw" ? article.titleSw : article.title}</h1>
        <p className="mt-3 text-plum-100">{lang === "sw" ? article.summarySw : article.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/20 px-3 py-1">⏱️ {article.readMins} min</span>
          <span className="rounded-full bg-white/20 px-3 py-1">✅ {article.reviewed}</span>
        </div>
      </div>

      {lang === "sw" && (
        <p className="mt-4 rounded-2xl bg-cream-100 p-4 text-sm text-plum-800 dark:bg-plum-900/40 dark:text-plum-200">
          ℹ️ Muhtasari kwa Kiswahili umeonyeshwa hapo juu. Makala kamili ipo kwa Kiingereza kwa sasa — tafsiri kamili zinakuja.
        </p>
      )}

      {/* Key facts */}
      <div className="mt-8 rounded-3xl border-2 border-coral-200 bg-coral-50 p-6 dark:border-coral-800 dark:bg-coral-900/20">
        <h2 className="font-extrabold text-coral-800 dark:text-coral-300">⭐ {lang === "sw" ? "Mambo Muhimu" : "Key facts"}</h2>
        <ul className="mt-3 space-y-2">
          {article.keyFacts.map((f, i) => (
            <li key={i} className="flex gap-2 text-sm text-plum-900 dark:text-plum-100">
              <span aria-hidden>💜</span> {f}
            </li>
          ))}
        </ul>
      </div>

      {article.sections.map((s, i) => (
        <section key={i} className="mt-10">
          <h2 className="text-2xl font-extrabold text-plum-950 dark:text-cream-50">{s.heading}</h2>
          {s.body.map((p, j) => (
            <p key={j} className="mt-4 leading-relaxed text-plum-800 dark:text-plum-200">{p}</p>
          ))}
        </section>
      ))}

      <div className="mt-12 rounded-3xl bg-white p-6 shadow dark:bg-plum-950/60">
        <h2 className="font-extrabold text-plum-950 dark:text-cream-50">📚 {lang === "sw" ? "Vyanzo" : "Sources"}</h2>
        <ul className="mt-2 list-inside list-disc text-sm text-plum-700 dark:text-plum-300">
          {article.sources.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
        <p className="mt-4 text-xs text-plum-500 dark:text-plum-400">
          This article is educational and does not replace professional medical advice. If you're worried, visit a clinic — our <Link href="/directory" className="font-bold text-coral-600">directory</Link> can help you find one.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link href="/community" className="rounded-2xl bg-plum-600 px-5 py-3.5 text-center font-bold text-white transition hover:bg-plum-700">
          💬 {t("ctaAsk")}
        </Link>
        <Link href="/chat" className="rounded-2xl bg-coral-500 px-5 py-3.5 text-center font-bold text-white transition hover:bg-coral-600">
          🤖 {lang === "sw" ? "Uliza Msaidizi wa AI" : "Ask the AI guide"}
        </Link>
      </div>
    </article>
  );
}
