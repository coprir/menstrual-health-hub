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
      <h2 className="text-2xl font-extrabold text-plum-950 dark:text-cream-50">❓ {title}</h2>
      <div className="mt-5 space-y-3">
        {items.map((item, i) => (
          <div key={i} className="overflow-hidden rounded-2xl bg-white shadow dark:bg-plum-950/60">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-plum-950 dark:text-cream-50"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              {item.q}
              <span className={`shrink-0 text-plum-500 transition-transform ${open === i ? "rotate-45" : ""}`} aria-hidden>＋</span>
            </button>
            {open === i && (
              <p className="border-t border-plum-100 px-5 py-4 text-sm text-plum-800 dark:border-plum-900 dark:text-plum-200">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
