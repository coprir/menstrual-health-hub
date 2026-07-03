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

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function DirectoryPage() {
  const { t } = useApp();
  const [county, setCounty] = useState("All");
  const [type, setType] = useState<string>("All");
  const [age, setAge] = useState("All");
  const [cost, setCost] = useState("All");
  const [geo, setGeo] = useState<{ lat: number; lng: number } | null>(null);
  const [geoState, setGeoState] = useState<"idle" | "locating" | "on" | "denied" | "unsupported">("idle");

  const locate = () => {
    if (geoState === "on") {
      setGeo(null);
      setGeoState("idle");
      return;
    }
    if (!("geolocation" in navigator)) {
      setGeoState("unsupported");
      return;
    }
    setGeoState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoState("on");
        setCounty("All"); // distance view spans counties
      },
      () => setGeoState("denied"),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
    );
  };

  const filtered = useMemo(() => {
    const base = services
      .filter(
        (s) =>
          (county === "All" || s.county === county) &&
          (type === "All" || s.type === type) &&
          (age === "All" || s.ageGroup === age) &&
          (cost === "All" || s.cost === cost || (cost === "Free" && s.cost === "Free & paid"))
      )
      .map((s) => ({
        ...s,
        distanceKm: geo ? haversineKm(geo.lat, geo.lng, s.lat, s.lng) : null,
      }));
    if (geo) base.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
    return base;
  }, [county, type, age, cost, geo]);

  const activeCounties = new Set(services.map((s) => s.county));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">📍 Support & Services Directory</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Clinics, youth-friendly centres, NGOs, pad donation points, counselling and community programmes across Kenya. Filter by county, service type, age group and cost.
      </p>
      <p className="mt-3 rounded-2xl bg-cream-100 p-3 text-xs font-semibold text-plum-700 dark:bg-plum-900/40 dark:text-plum-300">
        ℹ️ Directory of representative services. Verify hours by phone before travelling; the database grows as county partners are verified.
      </p>

      {/* Location services */}
      <div className="rise rise-1 mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={locate}
          className={`flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-3 font-bold transition-all duration-200 ${
            geoState === "on"
              ? "glow-plum bg-plum-600 text-white"
              : "bg-gradient-to-r from-coral-500 to-magenta-500 text-white shadow-lg hover:scale-[1.02]"
          }`}
          aria-pressed={geoState === "on"}
        >
          <svg viewBox="0 0 24 24" className={`h-5 w-5 ${geoState === "locating" ? "pulse-soft" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
            <circle cx="12" cy="12" r="8" />
          </svg>
          {geoState === "locating"
            ? "Finding you…"
            : geoState === "on"
            ? "Showing nearest first — tap to turn off"
            : "📍 Find services near me"}
        </button>
        {geoState === "denied" && (
          <p className="text-xs font-semibold text-coral-700 dark:text-coral-400">
            Location permission was denied — allow location access in your browser, or filter by county below instead.
          </p>
        )}
        {geoState === "unsupported" && (
          <p className="text-xs font-semibold text-coral-700 dark:text-coral-400">
            This browser doesn't support location — filter by county below instead.
          </p>
        )}
        {geoState === "on" && (
          <p className="text-xs font-semibold text-green-700 dark:text-green-400">
            ✅ Sorted by distance from you. Your location never leaves your device.
          </p>
        )}
      </div>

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
              <div className="flex items-center gap-1.5">
                {s.distanceKm !== null && (
                  <span className="glow-magenta rounded-full bg-gradient-to-r from-coral-500 to-magenta-500 px-3 py-1 text-xs font-extrabold text-white">
                    {s.distanceKm < 1 ? "<1" : Math.round(s.distanceKm)} km
                  </span>
                )}
                <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${s.cost === "Free" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" : "bg-cream-200 text-plum-700 dark:bg-plum-900/60 dark:text-plum-300"}`}>
                  {s.cost}
                </span>
              </div>
            </div>
            <h2 className="mt-3 font-extrabold text-plum-950 dark:text-cream-50">{s.name}</h2>
            <p className="mt-1 text-xs font-bold text-coral-600">{s.county} · {s.town}</p>
            <p className="mt-2 flex-1 text-sm text-plum-700 dark:text-plum-300">{s.desc}</p>
            <div className="mt-4 flex items-center justify-between border-t border-plum-100 pt-3 text-xs font-bold dark:border-plum-900">
              <span className="text-plum-500 dark:text-plum-400">👥 {s.ageGroup}</span>
              <span className="text-plum-800 dark:text-plum-200">📞 {s.contact}</span>
            </div>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-plum-600 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-plum-700"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9.5 19.5 4 21l1.5-5.5L16 5a2.1 2.1 0 0 1 3 3L8.5 18.5l-5.5 1.5" opacity="0" />
                <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Get directions
            </a>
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
