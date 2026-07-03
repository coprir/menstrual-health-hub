"use client";

import { useState } from "react";

const phases = [
  { id: "menstrual", label: "Menstrual", labelSw: "Hedhi", days: "Days 1–5", color: "#f95d46", from: -90, to: -26, desc: "The cycle begins — rest, warmth and iron-rich foods help." },
  { id: "follicular", label: "Follicular", labelSw: "Folikoli", days: "Days 1–13", color: "#fb923c", from: -26, to: 78, desc: "Energy rises as an egg matures." },
  { id: "ovulation", label: "Ovulation", labelSw: "Ovulation", days: "~Day 14", color: "#16a34a", from: 78, to: 116, desc: "An egg is released — the most fertile window." },
  { id: "luteal", label: "Luteal", labelSw: "Lutea", days: "Days 15–28", color: "#a855f7", from: 116, to: 270, desc: "Progesterone rises; PMS can appear before day 1 returns." },
];

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const rad = (a: number) => (a * Math.PI) / 180;
  const x0 = +(cx + r * Math.cos(rad(a0))).toFixed(2);
  const y0 = +(cy + r * Math.sin(rad(a0))).toFixed(2);
  const x1 = +(cx + r * Math.cos(rad(a1))).toFixed(2);
  const y1 = +(cy + r * Math.sin(rad(a1))).toFixed(2);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`;
}

export default function CycleOrbit({ lang = "en" }: { lang?: "en" | "sw" }) {
  const [active, setActive] = useState(phases[0]);

  return (
    <div className="relative mx-auto w-full max-w-md select-none">
      <svg viewBox="0 0 360 360" role="img" aria-label="Floating menstrual cycle visualization — tap a phase to explore">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#fff8ec" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#f3e8ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f3e8ff" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* glow core */}
        <circle cx="180" cy="180" r="130" fill="url(#core)" className="pulse-soft" />

        {/* phase arcs */}
        {phases.map((p) => (
          <path
            key={p.id}
            d={arcPath(180, 180, 128, p.from + 3, p.to - 3)}
            stroke={p.color}
            strokeWidth={active.id === p.id ? 17 : 11}
            strokeLinecap="round"
            fill="none"
            opacity={active.id === p.id ? 1 : 0.5}
            className="cursor-pointer"
            style={{ transition: "stroke-width .25s ease-out, opacity .25s ease-out" }}
            role="button"
            aria-label={`${p.label} phase, ${p.days}`}
            onClick={() => setActive(p)}
            onMouseEnter={() => setActive(p)}
          />
        ))}

        {/* orbiting glow dots */}
        <g className="orbit-spin">
          <circle cx="180" cy="38" r="7" fill="#ec4899" filter="url(#soft)" />
          <circle cx="180" cy="38" r="3.5" fill="#fff" />
        </g>
        <g className="orbit-spin-rev">
          <circle cx="322" cy="180" r="5" fill="#c4b5fd" filter="url(#soft)" />
          <circle cx="322" cy="180" r="2.5" fill="#fff" />
        </g>

        {/* center info */}
        <text x="180" y="162" textAnchor="middle" fontSize="15" fontWeight="800" fill={active.color}>
          {lang === "sw" ? active.labelSw : active.label}
        </text>
        <text x="180" y="184" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" opacity="0.65">
          {active.days}
        </text>
        <foreignObject x="105" y="196" width="150" height="90">
          <p style={{ fontSize: 10.5, lineHeight: 1.45, textAlign: "center", opacity: 0.8, margin: 0 }}>
            {active.desc}
          </p>
        </foreignObject>
      </svg>

      {/* floating satellite cards */}
      <div className="glass float-y absolute -left-2 top-8 rounded-2xl px-3.5 py-2 text-xs font-extrabold text-coral-700 shadow-lg dark:text-coral-300">
        {lang === "sw" ? "Siku 3–7 za hedhi" : "3–7 day periods are normal"}
      </div>
      <div className="glass float-y-slow absolute -right-2 bottom-10 rounded-2xl px-3.5 py-2 text-xs font-extrabold text-plum-700 shadow-lg dark:text-plum-300">
        {lang === "sw" ? "Mizunguko siku 21–35" : "Cycles: 21–35 days"}
      </div>
    </div>
  );
}
