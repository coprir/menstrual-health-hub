"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-context";

function greeting(lang: string) {
  const h = new Date().getHours();
  if (lang === "sw") {
    if (h < 12) return "Habari za asubuhi";
    if (h < 17) return "Habari za mchana";
    return "Habari za jioni";
  }
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const suggestions = [
  { href: "/chat", en: "Ask about cramps or pain", sw: "Uliza kuhusu maumivu" },
  { href: "/learn/first-period-guide", en: "First period guide", sw: "Mwongozo wa hedhi ya kwanza" },
  { href: "/products#quiz", en: "Find my best product", sw: "Pata bidhaa yangu bora" },
  { href: "/tracker", en: "Track my cycle privately", sw: "Fuatilia mzunguko wangu" },
];

export default function AiBubble() {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);
  const [greet, setGreet] = useState("Karibu");
  const path = usePathname();

  useEffect(() => setGreet(greeting(lang)), [lang]);
  useEffect(() => setOpen(false), [path]);

  if (path === "/chat") return null;

  return (
    <div className="fixed bottom-24 right-4 z-40 lg:bottom-6 lg:right-6">
      {open && (
        <div className="glass rise mb-3 w-72 rounded-3xl p-5 shadow-2xl">
          <p className="text-sm font-extrabold text-plum-950 dark:text-cream-50">
            {greet}! 🌸
          </p>
          <p className="mt-1 text-xs text-plum-700 dark:text-plum-300">
            {lang === "sw"
              ? "Mimi ni Dada AI — msaidizi wako wa siri wa afya ya hedhi."
              : "I'm Dada AI — your private menstrual health guide. What can I help with?"}
          </p>
          <div className="mt-3 space-y-2">
            {suggestions.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="block cursor-pointer rounded-xl bg-white/70 px-3.5 py-2.5 text-xs font-bold text-plum-800 transition-colors duration-200 hover:bg-plum-100 dark:bg-plum-900/50 dark:text-plum-200 dark:hover:bg-plum-800/60"
              >
                {lang === "sw" ? s.sw : s.en}
              </Link>
            ))}
          </div>
          <Link
            href="/chat"
            className="mt-3 block cursor-pointer rounded-xl bg-gradient-to-r from-magenta-500 to-plum-600 px-4 py-2.5 text-center text-xs font-extrabold text-white transition-transform duration-200 hover:scale-[1.02]"
          >
            {lang === "sw" ? "Fungua mazungumzo kamili" : "Open full chat"}
          </Link>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Dada AI assistant" : "Open Dada AI assistant"}
        aria-expanded={open}
        className="pulse-glow ml-auto grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-coral-500 via-magenta-500 to-plum-600 text-white shadow-xl transition-transform duration-200 hover:scale-110"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 3a7 7 0 0 1 7 7c0 2.4-1.2 4.3-2.6 5.7-.6.6-.9 1.4-.9 2.2V19a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-1.1c0-.8-.3-1.6-.9-2.2C6.2 14.3 5 12.4 5 10a7 7 0 0 1 7-7Z" />
            <circle cx="9.5" cy="10" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="14.5" cy="10" r="0.9" fill="currentColor" stroke="none" />
            <path d="M9.8 13c1.4 1 3 1 4.4 0" />
          </svg>
        )}
      </button>
    </div>
  );
}
