"use client";

import { useEffect, useRef } from "react";

// Deterministic pseudo-random layout for particles (stable across SSR/client)
const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const seed = (i * 137.5) % 100;
  return {
    left: `${(seed * 0.97 + 2) % 96}%`,
    size: 3 + ((i * 7) % 6),
    duration: 16 + ((i * 5) % 14),
    delay: -((i * 3.7) % 18),
  };
});

export default function Ambient() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cursor-reactive glow (desktop pointers only)
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const g = glowRef.current;
        if (g) {
          g.style.left = `${e.clientX}px`;
          g.style.top = `${e.clientY}px`;
          g.style.opacity = "1";
        }
      });
    };
    if (fine && !reduced) window.addEventListener("mousemove", onMove, { passive: true });

    // Click/tap ripple
    const onClick = (e: MouseEvent) => {
      if (reduced || document.documentElement.classList.contains("low-data")) return;
      const r = document.createElement("span");
      r.className = "mhh-ripple";
      const size = 90;
      r.style.width = r.style.height = `${size}px`;
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 700);
    };
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="ambient" aria-hidden>
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="morph" />
        <div className="streak" />
        <div className="streak streak-2" />
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
      <div id="cursor-glow" ref={glowRef} style={{ opacity: 0 }} aria-hidden />
    </>
  );
}
