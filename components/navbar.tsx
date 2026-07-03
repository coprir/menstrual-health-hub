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

export default function Navbar() {
  const { t, lang, setLang, dark, toggleDark, a11y, setA11y, lowData, toggleLowData } = useApp();
  const [open, setOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Menstrual Health Hub Kenya — home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral-500 to-plum-600 text-lg" aria-hidden>
              🌸
            </span>
            <span className="font-extrabold leading-tight text-plum-900 dark:text-plum-100">
              MH Hub <span className="text-coral-600">Kenya</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  path.startsWith(l.href)
                    ? "bg-plum-600 text-white"
                    : "text-plum-900 hover:bg-plum-100 dark:text-plum-100 dark:hover:bg-plum-900/50"
                }`}
              >
                {t(l.key)}
              </Link>
            ))}
            <Link
              href="/emergency"
              className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                path.startsWith("/emergency") ? "bg-coral-600 text-white" : "text-coral-700 hover:bg-coral-100 dark:text-coral-300 dark:hover:bg-coral-900/40"
              }`}
            >
              🆘 {t("emergency")}
            </Link>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setLang(lang === "en" ? "sw" : "en")}
              className="rounded-full border border-plum-300 px-2.5 py-1 text-xs font-bold text-plum-800 hover:bg-plum-100 dark:border-plum-700 dark:text-plum-200 dark:hover:bg-plum-900/50"
              aria-label="Toggle language"
            >
              {t("language")}
            </button>
            <button
              onClick={toggleDark}
              className="grid h-8 w-8 place-items-center rounded-full hover:bg-plum-100 dark:hover:bg-plum-900/50"
              aria-label={t("darkMode")}
              title={t("darkMode")}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <div className="relative">
              <button
                onClick={() => setA11yOpen((v) => !v)}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-plum-100 dark:hover:bg-plum-900/50"
                aria-label={t("accessibility")}
                aria-expanded={a11yOpen}
                title={t("accessibility")}
              >
                ♿
              </button>
              {a11yOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl glass p-3 shadow-xl text-sm">
                  <p className="mb-2 font-bold text-plum-900 dark:text-plum-100">{t("accessibility")}</p>
                  {(
                    [
                      ["normal", "Standard"],
                      ["dyslexia", "Dyslexia-friendly"],
                      ["lowvision", "Low vision (larger text)"],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      onClick={() => setA11y(mode)}
                      className={`mb-1 block w-full rounded-lg px-3 py-1.5 text-left ${
                        a11y === mode ? "bg-plum-600 text-white" : "hover:bg-plum-100 dark:hover:bg-plum-900/50 text-plum-900 dark:text-plum-100"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                  <hr className="my-2 border-plum-200 dark:border-plum-800" />
                  <label className="flex items-center gap-2 px-1 text-plum-900 dark:text-plum-100">
                    <input type="checkbox" checked={lowData} onChange={toggleLowData} />
                    Low-data mode
                  </label>
                </div>
              )}
            </div>
            <button
              className="lg:hidden grid h-9 w-9 place-items-center rounded-full hover:bg-plum-100 dark:hover:bg-plum-900/50 text-plum-900 dark:text-plum-100"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-4" aria-label="Mobile">
            {[...links, { href: "/emergency", key: "emergency" }, { href: "/chat", key: "chat" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-2.5 font-semibold ${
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
