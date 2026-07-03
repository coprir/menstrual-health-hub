"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/app-context";

const items = [
  {
    href: "/",
    key: "home",
    icon: (
      <path d="M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5" />
    ),
  },
  {
    href: "/learn",
    key: "learn",
    icon: (
      <path d="M12 5.5C10 4 7.5 3.5 4 3.5v15c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-15c-3.5 0-6 .5-8 2Zm0 0v15" />
    ),
  },
  {
    href: "/community",
    key: "community",
    icon: (
      <path d="M8 12h8m-8-3.5h8M21 12a8.5 8.5 0 0 1-12.4 7.6L4 21l1.5-4.3A8.5 8.5 0 1 1 21 12Z" />
    ),
  },
  {
    href: "/tracker",
    key: "tracker",
    icon: (
      <path d="M8 2.5v4m8-4v4M3.5 9h17m-16-4h15a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4.5 8.5h2v2H9v-2Z" />
    ),
  },
  {
    href: "/directory",
    key: "directory",
    icon: (
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
];

export default function BottomNav() {
  const { t } = useApp();
  const path = usePathname();

  return (
    <nav
      aria-label="Quick navigation"
      className="glass fixed bottom-3 left-3 right-3 z-40 rounded-3xl px-2 py-1.5 shadow-2xl lg:hidden"
    >
      <ul className="flex items-stretch justify-between">
        {items.map((it) => {
          const active = it.href === "/" ? path === "/" : path.startsWith(it.href);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 transition-colors duration-200 ${
                  active
                    ? "bg-gradient-to-br from-coral-500/15 to-plum-600/15 text-plum-800 dark:text-plum-200"
                    : "text-plum-500 hover:text-plum-800 dark:text-plum-400 dark:hover:text-plum-200"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`h-6 w-6 ${active ? "drop-shadow-[0_0_6px_var(--glow-plum)]" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active ? 2.2 : 1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {it.icon}
                </svg>
                <span className="text-[10px] font-bold leading-none">{t(it.key)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
