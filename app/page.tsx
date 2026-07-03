"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";
import CycleOrbit from "@/components/cycle-orbit";
import Reveal from "@/components/reveal";
import Counter from "@/components/counter";

const stats = [
  { end: 65, suffix: "%", label: "of women & girls in Kenya cannot always afford sanitary products", src: "MoH/FSG" },
  { end: 10, prefix: "1 in ", label: "African girls misses school during her period", src: "UNESCO" },
  { end: 2004, label: "Kenya became the FIRST country to scrap VAT on pads", src: "Treasury", plain: true },
  { end: 47, label: "counties this platform is built to serve — urban and rural alike", src: "MHH" },
];

const story = [
  {
    step: "01",
    title: "It starts with knowledge",
    body: "Medically-reviewed articles in English and Kiswahili — from a first period to endometriosis — written in plain, warm language with sources on every page.",
    href: "/learn",
    cta: "Enter the Education Hub",
    grad: "from-coral-500 to-magenta-500",
    icon: <path d="M12 5.5C10 4 7.5 3.5 4 3.5v15c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-15c-3.5 0-6 .5-8 2Zm0 0v15" />,
  },
  {
    step: "02",
    title: "No question left unasked",
    body: "An anonymous community where verified nurses answer what's too hard to say out loud. AI moderation keeps it kind; nobody ever knows your name.",
    href: "/community",
    cta: "Ask anonymously",
    grad: "from-magenta-500 to-plum-600",
    icon: <path d="M8 12h8m-8-3.5h8M21 12a8.5 8.5 0 0 1-12.4 7.6L4 21l1.5-4.3A8.5 8.5 0 1 1 21 12Z" />,
  },
  {
    step: "03",
    title: "Support you can walk to",
    body: "Clinics, youth centres, pad donation points and counselling across all 47 counties — filtered by what you need and what you can afford.",
    href: "/directory",
    cta: "Find services near you",
    grad: "from-plum-600 to-sunset-500",
    icon: <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  },
  {
    step: "04",
    title: "Whole schools transformed",
    body: "Toolkits, teacher training and boy-inclusive lessons that measurably cut teasing and keep girls in class — trusted by schools, NGOs and county teams.",
    href: "/schools",
    cta: "Open the Schools Portal",
    grad: "from-sunset-500 to-coral-500",
    icon: <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M12 8.5h.01" />,
  },
];

export default function Home() {
  const { t, lang } = useApp();

  return (
    <div className="overflow-x-clip">
      {/* ============ IMMERSIVE HERO ============ */}
      <section className="relative mx-auto grid min-h-[92svh] max-w-7xl items-center gap-10 px-4 pb-16 pt-10 lg:grid-cols-2 lg:pt-0">
        <div>
          <p className="rise glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold text-plum-800 dark:text-plum-200">
            <span className="inline-block h-2 w-2 rounded-full bg-magenta-500 pulse-soft" aria-hidden />
            {lang === "sw" ? "Imejengwa kwa ajili ya Kenya" : "A living digital support space, built for Kenya"}
          </p>

          <h1 className="rise rise-1 mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl xl:text-6xl">
            <span className="text-plum-950 dark:text-cream-50">
              {lang === "sw" ? "Kuwezesha kila mzunguko kwa " : "Empowering every cycle through "}
            </span>
            <span className="text-aurora">
              {lang === "sw" ? "maarifa, msaada na heshima." : "knowledge, support & dignity."}
            </span>
          </h1>

          <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-plum-800 dark:text-plum-200">
            {t("heroSub")}
          </p>

          <div className="rise rise-3 mt-8 grid gap-3 sm:grid-cols-2">
            <Link href="/learn" className="pulse-glow cursor-pointer rounded-2xl bg-gradient-to-r from-plum-600 to-magenta-600 px-5 py-4 text-center font-bold text-white transition-transform duration-200 hover:scale-[1.03]">
              {t("ctaLearn")}
            </Link>
            <Link href="/community" className="cursor-pointer rounded-2xl bg-gradient-to-r from-coral-500 to-sunset-500 px-5 py-4 text-center font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.03] hover:shadow-xl">
              {t("ctaAsk")}
            </Link>
            <Link href="/directory" className="glass hover-glow cursor-pointer rounded-2xl px-5 py-4 text-center font-bold text-plum-900 dark:text-plum-100">
              {t("ctaSupport")}
            </Link>
            <Link href="/schools" className="glass hover-glow cursor-pointer rounded-2xl px-5 py-4 text-center font-bold text-plum-900 dark:text-plum-100">
              {t("ctaSchools")}
            </Link>
          </div>
        </div>

        <div className="rise rise-2 relative">
          <div className="glass rounded-[3rem] p-6 shadow-2xl sm:p-10">
            <CycleOrbit lang={lang} />
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden>
          <div className="float-y flex flex-col items-center text-plum-400">
            <span className="text-xs font-bold">{lang === "sw" ? "Endelea chini" : "scroll"}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </section>

      {/* ============ LIVE STATS ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Kenya menstrual health statistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="glass hover-glow h-full rounded-3xl p-6 text-center">
                <p className="text-4xl font-extrabold text-aurora">
                  {s.plain ? s.end : <Counter end={s.end} prefix={s.prefix} suffix={s.suffix} />}
                </p>
                <p className="mt-2 text-sm font-medium text-plum-800 dark:text-plum-200">{s.label}</p>
                <p className="mt-2 text-xs text-plum-500 dark:text-plum-400">Source: {s.src}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SCROLL STORYTELLING ============ */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">
            {lang === "sw" ? "Safari ya heshima" : "One journey, "}
            <span className="text-aurora">{lang === "sw" ? "" : "four doors in"}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-plum-700 dark:text-plum-300">
            {lang === "sw"
              ? "Kutoka hedhi ya kwanza hadi kampeni ya kaunti nzima."
              : "From a girl's first period to a county-wide campaign — follow the story."}
          </p>
        </Reveal>

        <div className="relative mt-12 space-y-10">
          {/* connecting line */}
          <div aria-hidden className="absolute left-7 top-4 bottom-4 hidden w-px bg-gradient-to-b from-coral-400 via-magenta-500 to-sunset-400 opacity-40 sm:block" />
          {story.map((s, i) => (
            <Reveal key={s.step} delay={0.05}>
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className={`glow-magenta z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${s.grad} text-white`}>
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {s.icon}
                  </svg>
                </div>
                <div className="glass hover-glow flex-1 rounded-3xl p-7">
                  <p className="text-xs font-extrabold tracking-widest text-magenta-500">{s.step}</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-plum-950 dark:text-cream-50">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-plum-700 dark:text-plum-300">{s.body}</p>
                  <Link href={s.href} className="group mt-4 inline-flex cursor-pointer items-center gap-2 font-bold text-plum-700 transition-colors duration-200 hover:text-magenta-600 dark:text-plum-300">
                    {s.cta}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ MISSION BAND ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-plum-700 via-magenta-700 to-coral-600 p-10 text-white lg:p-14">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 float-y-slow" />
            <div aria-hidden className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/5 float-y" />
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight lg:text-4xl">
              No girl should miss class because of her period.
            </h2>
            <p className="mt-4 max-w-2xl text-plum-100">
              Kenya led the world in removing the pad tax and legislating free pads for schoolgirls. We carry that spirit online — ending stigma, keeping girls in school, and putting dignity within everyone's reach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-involved" className="cursor-pointer rounded-2xl bg-white px-6 py-3 font-bold text-plum-800 transition-transform duration-200 hover:scale-[1.04]">
                Donate pads or funds
              </Link>
              <Link href="/get-involved#volunteer" className="cursor-pointer rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition-colors duration-200 hover:bg-white/10">
                Volunteer
              </Link>
              <Link href="/chat" className="cursor-pointer rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition-colors duration-200 hover:bg-white/10">
                {t("chat")}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ QUICK DOORS ============ */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-2">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { href: "/tracker", title: "Private cycle tracker", desc: "Stored only on your phone. Works offline.", icon: <path d="M8 2.5v4m8-4v4M3.5 9h17m-16-4h15a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /> },
            { href: "/emergency", title: "Emergency guidance", desc: "Red flags, hotlines, and when to seek care today.", icon: <path d="M12 3 2.5 20h19L12 3Zm0 7v4m0 3.2h.01" /> },
            { href: "/products", title: "“Which product fits me?”", desc: "A 1-minute quiz with honest Kenyan prices.", icon: <path d="M9 3h6l1 4c1.8 1 3 2.9 3 5v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6c0-2.1 1.2-4 3-5l1-4Zm-1 9h8" /> },
          ].map((q, i) => (
            <Reveal key={q.href} delay={i * 0.1}>
              <Link href={q.href} className="glass hover-glow block h-full cursor-pointer rounded-3xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-coral-100 to-lavender-100 text-plum-700 dark:from-coral-900/40 dark:to-plum-900/40 dark:text-plum-300">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {q.icon}
                  </svg>
                </span>
                <p className="mt-3 font-extrabold text-plum-950 dark:text-cream-50">{q.title}</p>
                <p className="mt-1 text-sm text-plum-700 dark:text-plum-300">{q.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
