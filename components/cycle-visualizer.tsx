"use client";

import { useState } from "react";

interface PhaseInfo {
  name: string;
  nameSw: string;
  color: string;
  desc: string;
}

function phaseFor(day: number, cycleLen: number): PhaseInfo {
  const ovulation = cycleLen - 14;
  if (day <= 5)
    return { name: "Menstrual phase", nameSw: "Awamu ya hedhi", color: "#f95d46", desc: "The uterine lining sheds — this is your period. Energy may dip; heat and iron-rich foods help." };
  if (day < ovulation - 1)
    return { name: "Follicular phase", nameSw: "Awamu ya folikoli", color: "#f59e0b", desc: "Oestrogen rises as an egg matures. Many people feel their most energetic and focused." };
  if (day <= ovulation + 1)
    return { name: "Ovulation", nameSw: "Kutolewa kwa yai", color: "#16a34a", desc: "An egg is released. This is the most fertile time — clear, stretchy discharge is normal." };
  return { name: "Luteal phase", nameSw: "Awamu ya lutea", color: "#9333ea", desc: "Progesterone rises. PMS (bloating, tender breasts, mood shifts) can appear before the next period." };
}

export default function CycleVisualizer({ lang = "en" }: { lang?: "en" | "sw" }) {
  const [cycleLen, setCycleLen] = useState(28);
  const [selected, setSelected] = useState(1);

  const cx = 170, cy = 170, r = 130;
  const info = phaseFor(selected, cycleLen);

  return (
    <div className="glass neu rounded-[2rem] p-6 lg:p-8">
      <h3 className="text-xl font-extrabold text-plum-950 dark:text-cream-50">
        🔄 {lang === "sw" ? "Kielelezo cha Mzunguko" : "Interactive Cycle Visualizer"}
      </h3>
      <p className="mt-1 text-sm text-plum-700 dark:text-plum-300">
        {lang === "sw" ? "Gusa siku yoyote kuona awamu yake." : "Tap any day to see its phase. Adjust to your own cycle length."}
      </p>

      <div className="mt-4 flex items-center gap-3 text-sm font-semibold text-plum-800 dark:text-plum-200">
        <label htmlFor="cyclen">{lang === "sw" ? "Urefu wa mzunguko" : "Cycle length"}: {cycleLen} {lang === "sw" ? "siku" : "days"}</label>
        <input
          id="cyclen"
          type="range"
          min={21}
          max={35}
          value={cycleLen}
          onChange={(e) => {
            const v = Number(e.target.value);
            setCycleLen(v);
            if (selected > v) setSelected(v);
          }}
          className="accent-plum-600 flex-1"
        />
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-center">
        <svg viewBox="0 0 340 340" className="mx-auto w-full max-w-sm" role="img" aria-label="Circular diagram of the menstrual cycle days">
          {Array.from({ length: cycleLen }, (_, i) => {
            const day = i + 1;
            const angle = (i / cycleLen) * Math.PI * 2 - Math.PI / 2;
            // Round to avoid server/client floating-point hydration mismatches
            const x = Math.round((cx + r * Math.cos(angle)) * 100) / 100;
            const y = Math.round((cy + r * Math.sin(angle)) * 100) / 100;
            const p = phaseFor(day, cycleLen);
            const isSel = day === selected;
            return (
              <g key={day} onClick={() => setSelected(day)} className="cursor-pointer" role="button" aria-label={`Day ${day}: ${p.name}`}>
                <circle cx={x} cy={y} r={isSel ? 16 : 11} fill={p.color} opacity={isSel ? 1 : 0.75} stroke={isSel ? "#1f1027" : "none"} strokeWidth={2.5} style={{ transition: "all .2s" }} />
                <text x={x} y={y + 3.5} textAnchor="middle" fontSize={isSel ? 11 : 9} fontWeight="bold" fill="#fff">{day}</text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={78} fill={info.color} opacity="0.12" />
          <text x={cx} y={cy - 14} textAnchor="middle" fontSize="15" fontWeight="800" fill={info.color}>
            {lang === "sw" ? info.nameSw : info.name}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.7">
            {lang === "sw" ? "Siku" : "Day"} {selected} / {cycleLen}
          </text>
        </svg>

        <div>
          <div className="rounded-2xl p-5" style={{ background: `${info.color}18`, border: `2px solid ${info.color}55` }}>
            <p className="font-extrabold" style={{ color: info.color }}>
              {lang === "sw" ? info.nameSw : info.name} · {lang === "sw" ? "Siku" : "Day"} {selected}
            </p>
            <p className="mt-2 text-sm text-plum-900 dark:text-plum-100">{info.desc}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-bold">
            {[
              ["#f95d46", lang === "sw" ? "Hedhi (siku 1–5)" : "Period (days 1–5)"],
              ["#f59e0b", lang === "sw" ? "Folikoli" : "Follicular"],
              ["#16a34a", lang === "sw" ? "Ovulation" : "Ovulation"],
              ["#9333ea", lang === "sw" ? "Lutea (PMS)" : "Luteal (PMS window)"],
            ].map(([c, l]) => (
              <span key={l as string} className="flex items-center gap-2 text-plum-800 dark:text-plum-200">
                <span className="h-3 w-3 rounded-full" style={{ background: c as string }} /> {l}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-plum-600 dark:text-plum-400">
            ⚠️ {lang === "sw" ? "Kwa elimu tu — si njia ya kuzuia mimba." : "Educational only — not a contraception method. Ovulation timing varies."}
          </p>
        </div>
      </div>
    </div>
  );
}
