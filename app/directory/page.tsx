"use client";

import { useMemo, useState } from "react";
import { counties, services, type ServiceType } from "@/lib/data/services";
import { useApp } from "@/lib/app-context";

const typeIcons: Record<ServiceType, string> = {
  "Clinic": "🏥",
  "Youth-friendly centre": "🧑‍🤝‍🧑",
  "NGO programme": "🌍",
  "Pad donation point": "🎁",
  "Counseling": "💜",
  "Community programme": "🏘️",
};

const types = Object.keys(typeIcons) as ServiceType[];

export default function DirectoryPage() {
  const { t } = useApp();
  const [county, setCounty] = useState("All");
  const [type, setType] = useState<string>("All");
  const [age, setAge] = useState("All");
  const [cost, setCost] = useState("All");

  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          (county === "All" || s.county === county) &&
          (type === "All" || s.type === type) &&
          (age === "All" || s.ageGroup === age) &&
          (cost === "All" || s.cost === cost || (cost === "Free" && s.cost === "Free & paid"))
      ),
    [county, type, age, cost]
  );

  const activeCounties = new Set(services.map((s) => s.county));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">📍 Support & Services Directory</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Clinics, youth-friendly centres, NGOs, pad donation points, counselling and community programmes across Kenya. Filter by county, service type, age group and cost.
      </p>
      <p className="mt-3 rounded-2xl bg-cream-100 p-3 text-xs font-semibold text-plum-700 dark:bg-plum-900/40 dark:text-plum-300">
        ℹ️ Demo directory with representative sample entries. The production version runs on a verified, county-audited database updated quarterly.
      </p>

      {/* County chips "map" */}
      <div className="rise rise-2 mt-6 rounded-3xl bg-white p-6 shadow-md dark:bg-plum-950/60">
        <h2 className="font-extrabold text-plum-950 dark:text-cream-50">🗺️ Choose your county</h2>
        <p className="mt-1 text-xs text-plum-500 dark:text-plum-400">Highlighted counties have listed services in this demo.</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button onClick={() => setCounty("All")} className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${county === "All" ? "bg-coral-500 text-white" : "bg-plum-100 text-plum-700 hover:bg-plum-200 dark:bg-plum-900/60 dark:text-plum-300"}`}>
            {t("allCounties")}
          </button>
          {counties.map((c) => {
            const has = activeCounties.has(c);
            return (
              <button
                key={c}
                onClick={() => setCounty(c)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
                  county === c
                    ? "glow-coral scale-105 bg-coral-500 text-white"
                    : has
                    ? "bg-plum-600/90 text-white shadow-[0_0_10px_var(--glow-plum)] hover:bg-plum-700"
                    : "bg-plum-50 text-plum-400 hover:bg-plum-100 dark:bg-plum-950/80 dark:text-plum-600"
                }`}
              >
                {has && <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-magenta-300 pulse-soft align-middle" aria-hidden />}
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-2xl border border-plum-200 bg-white px-4 py-2.5 text-sm font-semibold dark:border-plum-800 dark:bg-plum-950/60 dark:text-cream-50" aria-label="Service type">
          <option value="All">All service types</option>
          {types.map((tp) => <option key={tp} value={tp}>{typeIcons[tp]} {tp}</option>)}
        </select>
        <select value={age} onChange={(e) => setAge(e.target.value)} className="rounded-2xl border border-plum-200 bg-white px-4 py-2.5 text-sm font-semibold dark:border-plum-800 dark:bg-plum-950/60 dark:text-cream-50" aria-label="Age group">
          <option value="All">All age groups</option>
          <option>Teens</option>
          <option>All ages</option>
          <option>Women 18+</option>
        </select>
        <select value={cost} onChange={(e) => setCost(e.target.value)} className="rounded-2xl border border-plum-200 bg-white px-4 py-2.5 text-sm font-semibold dark:border-plum-800 dark:bg-plum-950/60 dark:text-cream-50" aria-label="Cost">
          <option value="All">Free & paid</option>
          <option value="Free">{t("free")} only</option>
          <option value="Paid">{t("paid")}</option>
        </select>
      </div>

      <p className="mt-5 text-sm font-bold text-plum-700 dark:text-plum-300">{filtered.length} service{filtered.length === 1 ? "" : "s"} found</p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} className="glass hover-glow flex flex-col rounded-3xl p-6">
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl">{typeIcons[s.type]}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${s.cost === "Free" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" : "bg-cream-200 text-plum-700 dark:bg-plum-900/60 dark:text-plum-300"}`}>
                {s.cost}
              </span>
            </div>
            <h2 className="mt-3 font-extrabold text-plum-950 dark:text-cream-50">{s.name}</h2>
            <p className="mt-1 text-xs font-bold text-coral-600">{s.county} · {s.town}</p>
            <p className="mt-2 flex-1 text-sm text-plum-700 dark:text-plum-300">{s.desc}</p>
            <div className="mt-4 flex items-center justify-between border-t border-plum-100 pt-3 text-xs font-bold dark:border-plum-900">
              <span className="text-plum-500 dark:text-plum-400">👥 {s.ageGroup}</span>
              <span className="text-plum-800 dark:text-plum-200">📞 {s.contact}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-3xl bg-white p-10 text-center dark:bg-plum-950/60">
            <p className="text-4xl">🔍</p>
            <p className="mt-3 font-bold text-plum-800 dark:text-plum-200">No services match those filters in this demo.</p>
            <p className="mt-1 text-sm text-plum-600 dark:text-plum-400">Try "All counties" — or call the free One2One youth line <strong>1190</strong> for guidance anywhere in Kenya.</p>
          </div>
        )}
      </div>
    </div>
  );
}
