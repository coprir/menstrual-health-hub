"use client";

import { useState } from "react";
import { counties } from "@/lib/data/services";

const toolkits = [
  { emoji: "🎒", title: "School Menstrual Education Toolkit", desc: "12 lesson plans (upper primary & secondary), teacher notes, and boy-inclusive stigma sessions. English + Kiswahili key terms.", size: "PDF · 5 KB", file: "school-menstrual-education-toolkit.pdf" },
  { emoji: "📢", title: "Awareness Campaign Kit", desc: "Assembly scripts, social media templates, radio talking points and a Menstrual Hygiene Day (May 28) event plan.", size: "PDF · 5 KB", file: "awareness-campaign-kit.pdf" },
  { emoji: "🧑‍🏫", title: "Matron & Teacher Training Pack", desc: "Half-day training for school matrons: first-period support, product handling, disposal, and privacy standards.", size: "PDF · 4 KB", file: "matron-teacher-training-pack.pdf" },
  { emoji: "🖼️", title: "Printable Poster Set", desc: "10 low-ink A4 posters: cycle basics, myth-busting, product hygiene, red flags. Designed for cheap printing.", size: "PDF · 4 KB", file: "poster-set.pdf" },
  { emoji: "📋", title: "MHM Facility Checklist", desc: "Audit your school against Kenya MoH MHM Policy standards: water, privacy, disposal, emergency pad supply.", size: "PDF · 3 KB", file: "mhm-facility-checklist.pdf" },
  { emoji: "🧵", title: "Reusable Pad Sewing Guide", desc: "Patterns and step-by-step instructions for school clubs and women's groups to make quality reusable pads.", size: "PDF · 4 KB", file: "reusable-pad-sewing-guide.pdf" },
];

const impact = [
  { v: "412", l: "Schools using our toolkits (demo)" },
  { v: "38,900", l: "Girls reached with education sessions" },
  { v: "12,400", l: "Product kits distributed via partners" },
  { v: "31", l: "Counties with active programmes" },
];

const inspirations = [
  { name: "Free pads in public schools", desc: "Kenya's Basic Education (Amendment) Act 2017 committed government to provide free sanitary towels to schoolgirls — your school can register for the county supply chain." },
  { name: "Cup distribution programmes", desc: "Lake-region and coastal projects have shown menstrual cups + education keep girls in school and cut costs dramatically over time." },
  { name: "Boy-inclusive education", desc: "Programmes that teach boys alongside girls measurably reduce teasing and stigma — our toolkit includes ready-made mixed-class sessions." },
  { name: "Local reusable pad enterprises", desc: "Kenyan social enterprises train women's groups to sew and sell reusable pads — creating income and access at once." },
];

export default function SchoolsPage() {
  const [tab, setTab] = useState<"toolkits" | "events" | "impact" | "partner">("toolkits");
  const [msg, setMsg] = useState("");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">🏫 Schools & Organizations Portal</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Free, professional resources for schools, NGOs, healthcare organizations, community groups and county programmes — inspired by the Kenyan initiatives that pioneered menstrual dignity.
      </p>

      <div className="rise rise-2 mt-6 flex flex-wrap gap-2">
        {([["toolkits", "📚 Toolkits & Resources"], ["events", "📅 Events & Requests"], ["impact", "📊 Impact Dashboard"], ["partner", "🤝 Partner With Us"]] as const).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${tab === id ? "bg-plum-600 text-white shadow-md" : "bg-white text-plum-800 shadow hover:bg-plum-50 dark:bg-plum-950/60 dark:text-plum-200"}`}>
          {label}
          </button>
        ))}
      </div>

      {msg && <p className="mt-5 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-800 dark:bg-green-900/30 dark:text-green-300">{msg}</p>}

      {tab === "toolkits" && (
        <>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {toolkits.map((tk, i) => (
              <div key={i} className="flex flex-col rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:bg-plum-950/60">
                <span className="text-4xl">{tk.emoji}</span>
                <h2 className="mt-3 font-extrabold text-plum-950 dark:text-cream-50">{tk.title}</h2>
                <p className="mt-2 flex-1 text-sm text-plum-700 dark:text-plum-300">{tk.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-plum-400">{tk.size}</span>
                  <a
                    href={`/toolkits/${tk.file}`}
                    download
                    className="cursor-pointer rounded-xl bg-coral-500 px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-coral-600"
                  >
                    ⬇ Download
                  </a>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-extrabold text-plum-950 dark:text-cream-50">Inspired by what works in Kenya</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {inspirations.map((x, i) => (
              <div key={i} className="glass rounded-3xl p-6">
                <p className="font-extrabold text-plum-900 dark:text-plum-100">🇰🇪 {x.name}</p>
                <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">{x.desc}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "events" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">📅 Register for an event</h2>
            <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">Upcoming trainings and campaign days (demo listings):</p>
            <ul className="mt-4 space-y-3">
              {[
                ["May 28, 2027", "Menstrual Hygiene Day national campaign — all counties"],
                ["Aug 14, 2026", "Matron training webinar (free, Zoom + SMS notes)"],
                ["Sep 10, 2026", "Reusable pad sewing workshop — Kisumu"],
                ["Oct 2, 2026", "County MHM coordinators roundtable — Nairobi"],
              ].map(([d, e], i) => (
                <li key={i} className="rounded-2xl bg-cream-50 p-4 text-sm dark:bg-plum-900/40">
                  <span className="font-extrabold text-coral-600">{d}</span>
                  <span className="ml-2 text-plum-800 dark:text-plum-200">{e}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => setMsg("✅ Registration recorded (demo). Confirmation would arrive by email/SMS.")} className="mt-5 w-full rounded-2xl bg-plum-600 py-3 font-bold text-white hover:bg-plum-700">Register my organization</button>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">📦 Resource request form</h2>
            <form
              className="mt-4 space-y-4"
              onSubmit={(e) => { e.preventDefault(); setMsg("✅ Request submitted (demo). Our partnerships team responds within 5 working days."); }}
            >
              <input required placeholder="School / organization name" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Organization name" />
              <select className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="County">
                {counties.map((c) => <option key={c}>{c}</option>)}
              </select>
              <select className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="What do you need?">
                <option>Sanitary product supply support</option>
                <option>Education session / speaker</option>
                <option>Teacher & matron training</option>
                <option>Printed materials</option>
                <option>MHM facility assessment</option>
              </select>
              <textarea rows={3} placeholder="Tell us about your students/community and the need…" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Details" />
              <button className="w-full rounded-2xl bg-coral-500 py-3 font-bold text-white hover:bg-coral-600">Submit request</button>
            </form>
          </div>
        </div>
      )}

      {tab === "impact" && (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impact.map((s, i) => (
              <div key={i} className="glass neu rounded-3xl p-6 text-center">
                <p className="text-4xl font-extrabold text-plum-700 dark:text-plum-300">{s.v}</p>
                <p className="mt-2 text-sm font-semibold text-plum-700 dark:text-plum-300">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">🗺️ County outreach coverage (demo data)</h2>
            <p className="mt-1 text-sm text-plum-600 dark:text-plum-300">Share of schools reached per region</p>
            <div className="mt-5 space-y-3">
              {[["Nairobi Metro", 78], ["Lake Region", 64], ["Coast", 52], ["Central", 61], ["Rift Valley", 44], ["Eastern", 38], ["North Eastern", 21], ["Western", 57]].map(([r, v]) => (
                <div key={r as string}>
                  <div className="flex justify-between text-sm font-bold text-plum-800 dark:text-plum-200">
                    <span>{r}</span><span>{v}%</span>
                  </div>
                  <div className="mt-1 h-3 overflow-hidden rounded-full bg-plum-100 dark:bg-plum-900">
                    <div className="h-full rounded-full bg-gradient-to-r from-coral-500 to-plum-600" style={{ width: `${v}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-plum-500 dark:text-plum-400">School attendance impact tracking: partner schools report absence days before/after programme entry; dashboards update termly.</p>
          </div>
        </div>
      )}

      {tab === "partner" && (
        <div className="mt-8 max-w-2xl">
          <div className="rounded-3xl bg-white p-7 shadow-md dark:bg-plum-950/60">
            <h2 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">🤝 NGO / Organization partnership application</h2>
            <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">
              We partner with NGOs, county health teams, faith groups and businesses on product access, education and research. Verified partners appear in our Support Directory.
            </p>
            <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); setMsg("✅ Application received (demo). Verification includes registration documents and a reference check — expect contact within 10 working days."); }}>
              <input required placeholder="Organization name" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Organization name" />
              <input placeholder="NGO registration number" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Registration number" />
              <input type="email" required placeholder="Contact email" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Email" />
              <select className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Partnership type">
                <option>Product donation & distribution</option>
                <option>Education delivery</option>
                <option>Healthcare services</option>
                <option>Funding / sponsorship</option>
                <option>Research & data</option>
              </select>
              <textarea rows={3} placeholder="Describe your work and proposed collaboration…" className="w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Description" />
              <button className="w-full rounded-2xl bg-plum-600 py-3 font-bold text-white hover:bg-plum-700">Apply for partnership</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
