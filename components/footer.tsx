"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";

export default function Footer() {
  const { t } = useApp();
  return (
    <footer className="mt-20 border-t border-plum-100 bg-white/70 dark:border-plum-900 dark:bg-plum-950/40">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-extrabold text-plum-900 dark:text-plum-100">
            <span aria-hidden>🌸</span> Menstrual Health Hub Kenya
          </p>
          <p className="mt-3 text-sm text-plum-700 dark:text-plum-300">
            {t("heroTitle")} — a digital menstrual health ecosystem for every Kenyan girl, woman, school and community.
          </p>
          <p className="mt-4 rounded-xl bg-cream-100 dark:bg-plum-900/40 p-3 text-xs text-plum-700 dark:text-plum-300">
            ⚠️ Educational information only — not a substitute for professional medical advice. In an emergency call <strong>999 / 112</strong>.
          </p>
        </div>
        <div>
          <p className="font-bold text-plum-900 dark:text-plum-100">Learn</p>
          <ul className="mt-3 space-y-2 text-sm text-plum-700 dark:text-plum-300">
            <li><Link className="hover:text-coral-600" href="/learn">Education Center</Link></li>
            <li><Link className="hover:text-coral-600" href="/products">Period Products</Link></li>
            <li><Link className="hover:text-coral-600" href="/tracker">Cycle Tracker</Link></li>
            <li><Link className="hover:text-coral-600" href="/chat">Ask the AI Guide</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-plum-900 dark:text-plum-100">Support</p>
          <ul className="mt-3 space-y-2 text-sm text-plum-700 dark:text-plum-300">
            <li><Link className="hover:text-coral-600" href="/community">Anonymous Q&A</Link></li>
            <li><Link className="hover:text-coral-600" href="/directory">Services Directory</Link></li>
            <li><Link className="hover:text-coral-600" href="/emergency">Emergency Help</Link></li>
            <li><Link className="hover:text-coral-600" href="/schools">Schools & Organizations</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-plum-900 dark:text-plum-100">Trust</p>
          <ul className="mt-3 space-y-2 text-sm text-plum-700 dark:text-plum-300">
            <li>✅ Content reviewed by registered health professionals</li>
            <li>📚 Sources cited on every article</li>
            <li>🇰🇪 Aligned with Kenya MoH MHM Policy 2019–2030</li>
            <li><Link className="hover:text-coral-600" href="/get-involved">Donate · Volunteer · Stories</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-plum-100 dark:border-plum-900 py-4 text-center text-xs text-plum-600 dark:text-plum-400">
        Made with dignity in Kenya 🇰🇪 · Demo platform · © 2026 Menstrual Health Hub Kenya
      </div>
    </footer>
  );
}
