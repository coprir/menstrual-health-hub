"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({ items, title = "Frequently Asked Questions" }: { items: FaqItem[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-label={title}>
      <h2 className="text-2xl font-extrabold text-plum-950 dark:text-cream-50">{title}</h2>
      <div className="mt-5 space-y-3">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className={`glass overflow-hidden rounded-2xl transition-shadow duration-300 ${isOpen ? "glow-plum" : ""}`}>
              <button
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold text-plum-950 transition-colors duration-200 hover:bg-plum-50/50 dark:text-cream-50 dark:hover:bg-plum-900/30"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                {item.q}
                <svg
                  viewBox="0 0 24 24"
                  className={`h-5 w-5 shrink-0 text-magenta-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <div className={`acc-body ${isOpen ? "open" : ""}`}>
                <div>
                  <p className="border-t border-plum-100 px-5 py-4 text-sm leading-relaxed text-plum-800 dark:border-plum-900 dark:text-plum-200">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
