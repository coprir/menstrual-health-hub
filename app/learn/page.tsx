"use client";

import Link from "next/link";
import { useState } from "react";
import { articles } from "@/lib/data/articles";
import { useApp } from "@/lib/app-context";
import CycleVisualizer from "@/components/cycle-visualizer";
import Faq from "@/components/faq";

const categories = [
  { id: "all", label: "All topics", labelSw: "Mada zote" },
  { id: "basics", label: "Cycle basics", labelSw: "Misingi" },
  { id: "wellbeing", label: "Wellbeing", labelSw: "Ustawi" },
  { id: "conditions", label: "Conditions", labelSw: "Hali za kiafya" },
  { id: "community", label: "Community & myths", labelSw: "Jamii na imani" },
];

const faqs = [
  { q: "How much bleeding is normal?", a: "Most people lose only 30–80ml over a whole period — it looks like more than it is. Soaking a pad every 1–2 hours, clots larger than a bottle top, or bleeding beyond 8 days count as heavy and deserve a clinic visit." },
  { q: "Can I bathe or swim during my period?", a: "Yes! Bathing is healthy and warm water eases cramps. For swimming, a tampon, cup or period underwear designed for swimming works well." },
  { q: "Do periods sync between friends?", a: "It feels true, but large studies show cycle 'syncing' is coincidence — cycles of different lengths naturally overlap sometimes." },
  { q: "Is it safe to skip periods using contraceptives?", a: "For most people, yes — many contraceptive methods safely reduce or stop bleeding, and no harmful 'build-up' occurs. Discuss options with a clinic." },
  { q: "Why is my period blood sometimes brown?", a: "Brown blood is simply older blood that took longer to leave the body — very common at the start and end of a period, and completely normal." },
  { q: "Can pain medicine 'damage my womb'?", a: "No. Ibuprofen or paracetamol used as directed for period pain is safe and does not affect fertility. Untreated severe pain is the thing worth worrying about." },
];

export default function LearnPage() {
  const { lang, t } = useApp();
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = articles.filter((a) => {
    const matchesCat = cat === "all" || a.category === cat;
    const q = search.toLowerCase();
    const matchesQ = !q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q) || a.titleSw.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="rise">
        <h1 className="text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">
          📖 {lang === "sw" ? "Kituo cha Elimu ya Hedhi" : "Menstrual Education Center"}
        </h1>
        <p className="mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
          {lang === "sw"
            ? "Maktaba kamili ya elimu — imekaguliwa kitabibu, kwa lugha rahisi, na vyanzo kwenye kila makala."
            : "A complete, medically-reviewed library in plain language — with sources cited on every article and a Kiswahili summary on each."}
        </p>
      </div>

      <div className="rise rise-1 mt-8">
        <CycleVisualizer lang={lang} />
      </div>

      {/* Filters */}
      <div className="mt-10 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              cat === c.id ? "bg-plum-600 text-white shadow-md" : "bg-white text-plum-800 shadow hover:bg-plum-50 dark:bg-plum-950/60 dark:text-plum-200"
            }`}
          >
            {lang === "sw" ? c.labelSw : c.label}
          </button>
        ))}
        <div className="relative ml-auto w-full sm:w-72">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`${t("search")}...`}
            className="glass w-full rounded-full px-4 py-2.5 pl-10 text-sm text-plum-900 placeholder:text-plum-400 dark:text-cream-50"
            aria-label={t("search")}
          />
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          {search && (
            <div className="glass rise absolute z-20 mt-2 w-full overflow-hidden rounded-2xl shadow-xl">
              {articles
                .filter((a) => (a.title + a.titleSw + a.summary).toLowerCase().includes(search.toLowerCase()))
                .slice(0, 4)
                .map((a) => (
                  <Link
                    key={a.slug}
                    href={`/learn/${a.slug}`}
                    className="block cursor-pointer px-4 py-2.5 text-sm font-semibold text-plum-800 transition-colors duration-150 hover:bg-plum-100/70 dark:text-plum-200 dark:hover:bg-plum-900/60"
                  >
                    {a.emoji} {lang === "sw" ? a.titleSw : a.title}
                  </Link>
                ))}
              {articles.filter((a) => (a.title + a.titleSw + a.summary).toLowerCase().includes(search.toLowerCase())).length === 0 && (
                <p className="px-4 py-2.5 text-sm text-plum-500">No matches — try “pain”, “myths”, “PCOS”…</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Article grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <Link
            key={a.slug}
            href={`/learn/${a.slug}`}
            className="group glass hover-glow cursor-pointer rounded-3xl p-6"
          >
            <div className="flex items-start justify-between">
              <span className="text-4xl transition group-hover:scale-110">{a.emoji}</span>
              <span className="rounded-full bg-cream-100 px-3 py-1 text-xs font-bold text-plum-700 dark:bg-plum-900/60 dark:text-plum-300">
                {a.readMins} min
              </span>
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-plum-950 group-hover:text-coral-600 dark:text-cream-50">
              {lang === "sw" ? a.titleSw : a.title}
            </h2>
            <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">{lang === "sw" ? a.summarySw : a.summary}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-900/30 dark:text-green-300">
              ✅ {t("medicallyReviewed")}
            </p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full rounded-3xl bg-white p-10 text-center text-plum-600 dark:bg-plum-950/60 dark:text-plum-300">
            No articles match — try another search.
          </p>
        )}
      </div>

      <div className="mt-14">
        <Faq items={faqs} title={lang === "sw" ? "Maswali Yanayoulizwa Mara kwa Mara" : "Frequently Asked Questions"} />
      </div>
    </div>
  );
}
