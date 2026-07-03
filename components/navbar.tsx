"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";

const links = [
  { href: "/learn", key: "learn" },
  { href: "/products", key: "products" },
  { href: "/community", key: "community" },
  { href: "/directory", key: "directory" },
  { href: "/tracker", key: "tracker" },
  { href: "/schools", key: "schools" },
  { href: "/get-involved", key: "getInvolved" },
];

const FONT_SCALES = [
  { v: 1, label: "A" },
  { v: 1.15, label: "A+" },
  { v: 1.3, label: "A++" },
];

export default function Navbar() {
  const {
    t, lang, setLang, dark, toggleDark, a11y, setA11y,
    lowData, toggleLowData, fontScale, setFontScale,
    highContrast, toggleHighContrast,
  } = useApp();
  const [open, setOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-3 z-50 mx-3 rounded-3xl glass shadow-lg lg:mx-6">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link href="/" className="flex shrink-0 cursor-pointer items-center gap-2" aria-label="Menstrual Health Hub Kenya — home">
            <span className="glow-magenta grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral-500 via-magenta-500 to-plum-600" aria-hidden>
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor" aria-hidden>
                <path d="M12 21c4.5-3.4 7-7 7-10.2C19 7 16.4 4.6 13.5 5.6c-.6.2-1.1.5-1.5 1-.4-.5-.9-.8-1.5-1C7.6 4.6 5 7 5 10.8 5 14 7.5 17.6 12 21Z" />
              </svg>
            </span>
            <span className="font-extrabold leading-tight text-plum-900 dark:text-plum-100">
              MH Hub <span className="text-aurora">Kenya</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                  path.startsWith(l.href)
                    ? "glow-plum bg-plum-600 text-white"
                    : "text-plum-900 hover:bg-plum-100 dark:text-plum-100 dark:hover:bg-plum-900/50"
                }`}
              >
                {t(l.key)}
              </Link>
            ))}
            <Link
              href="/emergency"
              className={`cursor-pointer rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200 ${
                path.startsWith("/emergency")
                  ? "glow-coral bg-coral-600 text-white"
                  : "text-coral-700 hover:bg-coral-100 dark:text-coral-300 dark:hover:bg-coral-900/40"
              }`}
            >
              {t("emergency")}
            </Link>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setLang(lang === "en" ? "sw" : "en")}
              className="cursor-pointer rounded-full border border-plum-300 px-2.5 py-1 text-xs font-bold text-plum-800 transition-colors duration-200 hover:bg-plum-100 dark:border-plum-700 dark:text-plum-200 dark:hover:bg-plum-900/50"
              aria-label="Toggle language"
            >
              {t("language")}
            </button>

            <button
              onClick={toggleDark}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-plum-800 transition-colors duration-200 hover:bg-plum-100 dark:text-plum-200 dark:hover:bg-plum-900/50"
              aria-label={t("darkMode")}
              title={t("darkMode")}
            >
              {dark ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setA11yOpen((v) => !v)}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-plum-800 transition-colors duration-200 hover:bg-plum-100 dark:text-plum-200 dark:hover:bg-plum-900/50"
                aria-label={t("accessibility")}
                aria-expanded={a11yOpen}
                title={t("accessibility")}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="5" r="2" />
                  <path d="M4 9.5c5.3 1.2 10.7 1.2 16 0M12 11v4m0 0-3 6m3-6 3 6" />
                </svg>
              </button>
              {a11yOpen && (
                <div className="glass rise absolute right-0 z-50 mt-2 w-64 rounded-2xl p-3 text-sm shadow-xl">
                  <p className="mb-2 font-bold text-plum-900 dark:text-plum-100">{t("accessibility")}</p>
                  {(
                    [
                      ["normal", "Standard"],
                      ["dyslexia", "Dyslexia-friendly font"],
                      ["lowvision", "Low vision (larger text)"],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      onClick={() => setA11y(mode)}
                      className={`mb-1 block w-full cursor-pointer rounded-lg px-3 py-2 text-left transition-colors duration-200 ${
                        a11y === mode ? "bg-plum-600 text-white" : "text-plum-900 hover:bg-plum-100 dark:text-plum-100 dark:hover:bg-plum-900/50"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                  <hr className="my-2 border-plum-200 dark:border-plum-800" />
                  <p className="mb-1.5 px-1 text-xs font-bold text-plum-600 dark:text-plum-300">Text size</p>
                  <div className="flex gap-1.5 px-1">
                    {FONT_SCALES.map((f) => (
                      <button
                        key={f.v}
                        onClick={() => setFontScale(f.v)}
                        aria-pressed={fontScale === f.v}
                        className={`min-h-[38px] flex-1 cursor-pointer rounded-lg text-sm font-extrabold transition-colors duration-200 ${
                          fontScale === f.v ? "bg-plum-600 text-white" : "bg-plum-50 text-plum-800 hover:bg-plum-100 dark:bg-plum-900/50 dark:text-plum-200"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <hr className="my-2 border-plum-200 dark:border-plum-800" />
                  <label className="flex cursor-pointer items-center gap-2 px-1 py-1 text-plum-900 dark:text-plum-100">
                    <input type="checkbox" checked={highContrast} onChange={toggleHighContrast} />
                    High contrast mode
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 px-1 py-1 text-plum-900 dark:text-plum-100">
                    <input type="checkbox" checked={lowData} onChange={toggleLowData} />
                    Low-data mode
                  </label>
                </div>
              )}
            </div>

            <button
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-plum-900 transition-colors duration-200 hover:bg-plum-100 dark:text-plum-100 dark:hover:bg-plum-900/50 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {open && (
          <nav className="pb-4 lg:hidden" aria-label="Mobile">
            {[...links, { href: "/emergency", key: "emergency" }, { href: "/chat", key: "chat" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block cursor-pointer rounded-xl px-4 py-3 font-semibold transition-colors duration-200 ${
                  path.startsWith(l.href)
                    ? "bg-plum-600 text-white"
                    : "text-plum-900 hover:bg-plum-100 dark:text-plum-100 dark:hover:bg-plum-900/50"
                }`}
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
