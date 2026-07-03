"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";

const stats = [
  { value: "65%", label: "of women & girls in Kenya cannot always afford sanitary products (period poverty)", src: "MoH/FSG" },
  { value: "1 in 10", label: "African girls misses school during her period", src: "UNESCO" },
  { value: "2004", label: "Kenya became the FIRST country in the world to scrap VAT on pads", src: "Treasury" },
  { value: "47", label: "counties this platform is built to serve — urban and rural alike", src: "MHH" },
];

const pillars = [
  { emoji: "📖", title: "Reliable knowledge", desc: "Medically-reviewed articles in English and Kiswahili, with sources on every page." },
  { emoji: "🤝", title: "Safe community", desc: "Anonymous questions answered by verified nurses and trained moderators." },
  { emoji: "🏫", title: "Schools & partners", desc: "Toolkits, campaign kits and dashboards for schools, NGOs and county programmes." },
  { emoji: "📍", title: "Real support", desc: "A county-by-county directory of clinics, donation points and counselling." },
];

function HeroIllustration() {
  return (
    <svg viewBox="0 0 420 300" className="w-full max-w-md" role="img" aria-label="Illustration of Kenyan students, a health worker and a community leader standing together">
      {/* sun */}
      <circle cx="350" cy="55" r="30" fill="#fbbf24" opacity="0.85" className="pulse-soft" />
      {/* ground */}
      <ellipse cx="210" cy="272" rx="190" ry="20" fill="#a855f7" opacity="0.15" />
      {/* student 1 */}
      <g className="sway">
        <circle cx="90" cy="120" r="24" fill="#8d5524" />
        <path d="M66 120 a24 24 0 0 1 48 0 l-6 -18 a20 20 0 0 0 -36 0 z" fill="#2d1810" />
        <rect x="68" y="146" width="44" height="70" rx="14" fill="#f95d46" />
        <rect x="74" y="216" width="14" height="40" rx="6" fill="#1f2937" />
        <rect x="92" y="216" width="14" height="40" rx="6" fill="#1f2937" />
        <circle cx="82" cy="116" r="3" fill="#1f2937" />
        <circle cx="98" cy="116" r="3" fill="#1f2937" />
        <path d="M82 130 q8 7 16 0" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {/* health worker */}
      <g>
        <circle cx="190" cy="105" r="26" fill="#6b4423" />
        <path d="M164 105 a26 26 0 0 1 52 0 l-4 -20 a23 23 0 0 0 -44 0 z" fill="#111" />
        <rect x="162" y="134" width="56" height="86" rx="16" fill="#ffffff" stroke="#e9d5ff" strokeWidth="2" />
        <rect x="182" y="150" width="16" height="26" rx="3" fill="#f95d46" />
        <rect x="176" y="158" width="28" height="9" rx="3" fill="#f95d46" />
        <rect x="170" y="220" width="16" height="44" rx="7" fill="#374151" />
        <rect x="194" y="220" width="16" height="44" rx="7" fill="#374151" />
        <circle cx="181" cy="101" r="3" fill="#111" />
        <circle cx="199" cy="101" r="3" fill="#111" />
        <path d="M181 116 q9 8 18 0" stroke="#111" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {/* student 2 with book */}
      <g className="sway" style={{ animationDelay: "1.2s" }}>
        <circle cx="290" cy="125" r="22" fill="#a0672d" />
        <path d="M268 125 a22 22 0 0 1 44 0 l-5 -16 a18 18 0 0 0 -34 0 z" fill="#3d2314" />
        <rect x="270" y="149" width="40" height="64" rx="13" fill="#9333ea" />
        <rect x="275" y="213" width="13" height="38" rx="6" fill="#1f2937" />
        <rect x="292" y="213" width="13" height="38" rx="6" fill="#1f2937" />
        <rect x="262" y="172" width="26" height="18" rx="2" fill="#fff8ec" stroke="#c084fc" strokeWidth="1.5" transform="rotate(-8 275 181)" />
        <circle cx="283" cy="121" r="3" fill="#1f2937" />
        <circle cx="297" cy="121" r="3" fill="#1f2937" />
        <path d="M283 134 q7 6 14 0" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {/* community leader */}
      <g>
        <circle cx="370" cy="135" r="20" fill="#8d5524" />
        <path d="M350 132 a20 20 0 0 1 40 0 l0 -10 a20 14 0 0 0 -40 0 z" fill="#f59e0b" />
        <rect x="352" y="156" width="36" height="60" rx="12" fill="#16a34a" />
        <rect x="356" y="216" width="12" height="36" rx="5" fill="#1f2937" />
        <rect x="372" y="216" width="12" height="36" rx="5" fill="#1f2937" />
        <circle cx="364" cy="132" r="2.5" fill="#1f2937" />
        <circle cx="377" cy="132" r="2.5" fill="#1f2937" />
        <path d="M364 143 q6 5 12 0" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* hearts */}
      <text x="130" y="70" fontSize="20" className="pulse-soft">💜</text>
      <text x="240" y="55" fontSize="16" className="pulse-soft" style={{ animationDelay: "1s" }}>🌸</text>
      <text x="30" y="100" fontSize="15" className="pulse-soft" style={{ animationDelay: "2s" }}>❤️</text>
    </svg>
  );
}

export default function Home() {
  const { t } = useApp();

  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="blob absolute -top-20 -left-20 h-80 w-80 rounded-full bg-coral-300/50" />
          <div className="blob absolute top-40 right-0 h-96 w-96 rounded-full bg-plum-300/40" style={{ animationDelay: "3s" }} />
          <div className="blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cream-300/60" style={{ animationDelay: "6s" }} />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 lg:pt-24 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-bold text-plum-800 dark:text-plum-200">
              🇰🇪 Built for Kenya · English · Kiswahili
            </p>
            <h1 className="rise rise-1 mt-5 text-4xl font-extrabold leading-tight text-plum-950 dark:text-cream-50 sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-coral-600 via-plum-600 to-plum-800 bg-clip-text text-transparent dark:from-coral-400 dark:via-plum-300 dark:to-plum-400">
                {t("heroTitle")}
              </span>
            </h1>
            <p className="rise rise-2 mt-5 max-w-xl text-lg text-plum-800 dark:text-plum-200">{t("heroSub")}</p>

            <div className="rise rise-3 mt-8 grid gap-3 sm:grid-cols-2">
              <Link href="/learn" className="rounded-2xl bg-gradient-to-r from-plum-600 to-plum-700 px-5 py-3.5 text-center font-bold text-white shadow-lg shadow-plum-500/25 transition hover:scale-[1.02] hover:shadow-xl">
                📖 {t("ctaLearn")}
              </Link>
              <Link href="/community" className="rounded-2xl bg-gradient-to-r from-coral-500 to-coral-600 px-5 py-3.5 text-center font-bold text-white shadow-lg shadow-coral-500/25 transition hover:scale-[1.02] hover:shadow-xl">
                💬 {t("ctaAsk")}
              </Link>
              <Link href="/directory" className="glass rounded-2xl px-5 py-3.5 text-center font-bold text-plum-900 shadow transition hover:scale-[1.02] dark:text-plum-100">
                📍 {t("ctaSupport")}
              </Link>
              <Link href="/schools" className="glass rounded-2xl px-5 py-3.5 text-center font-bold text-plum-900 shadow transition hover:scale-[1.02] dark:text-plum-100">
                🏫 {t("ctaSchools")}
              </Link>
            </div>
          </div>

          <div className="rise rise-2 flex justify-center">
            <div className="glass neu rounded-[2.5rem] p-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-12" aria-label="Kenya menstrual health statistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className={`rise rise-${i + 1} glass neu rounded-3xl p-6 text-center`}>
              <p className="text-4xl font-extrabold text-coral-600 dark:text-coral-400">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-plum-800 dark:text-plum-200">{s.label}</p>
              <p className="mt-2 text-xs text-plum-500 dark:text-plum-400">Source: {s.src}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-center text-3xl font-extrabold text-plum-950 dark:text-cream-50">
          One hub. <span className="text-coral-600">Every need.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-plum-700 dark:text-plum-300">
          From a girl's first period to a county-wide school campaign — trusted information and real support, designed for low bandwidth and every device.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div key={i} className="group rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-1.5 hover:shadow-xl dark:bg-plum-950/60 dark:shadow-black/30">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-coral-100 to-plum-100 text-3xl transition group-hover:scale-110 dark:from-coral-900/40 dark:to-plum-900/40">
                {p.emoji}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-plum-950 dark:text-cream-50">{p.title}</h3>
              <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION BAND */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-plum-700 via-plum-800 to-coral-700 p-10 text-white lg:p-14">
          <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/5" />
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight lg:text-4xl">
            No girl should miss class because of her period.
          </h2>
          <p className="mt-4 max-w-2xl text-plum-100">
            Kenya led the world in removing the pad tax and legislating free pads for schoolgirls. We carry that spirit online — ending stigma, keeping girls in school, and putting dignity within everyone's reach.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/get-involved" className="rounded-2xl bg-white px-6 py-3 font-bold text-plum-800 transition hover:scale-[1.03]">
              💜 Donate pads or funds
            </Link>
            <Link href="/get-involved#volunteer" className="rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10">
              🙋 Volunteer
            </Link>
            <Link href="/chat" className="rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10">
              🤖 {t("chat")}
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK LINKS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/tracker" className="glass rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-2xl">🗓️</p>
            <p className="mt-2 font-extrabold text-plum-950 dark:text-cream-50">Private cycle tracker</p>
            <p className="text-sm text-plum-700 dark:text-plum-300">Stored only on your phone. Works offline.</p>
          </Link>
          <Link href="/emergency" className="glass rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-2xl">🆘</p>
            <p className="mt-2 font-extrabold text-plum-950 dark:text-cream-50">Emergency guidance</p>
            <p className="text-sm text-plum-700 dark:text-plum-300">Red flags, hotlines, and when to seek care today.</p>
          </Link>
          <Link href="/products" className="glass rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-2xl">🧭</p>
            <p className="mt-2 font-extrabold text-plum-950 dark:text-cream-50">"Which product is right for me?"</p>
            <p className="text-sm text-plum-700 dark:text-plum-300">A 1-minute quiz with honest Kenyan prices.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
