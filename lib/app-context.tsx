"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Lang, tr } from "./translations";

type A11yMode = "normal" | "dyslexia" | "lowvision";

interface AppState {
  lang: Lang;
  dark: boolean;
  a11y: A11yMode;
  lowData: boolean;
  fontScale: number;
  highContrast: boolean;
  setLang: (l: Lang) => void;
  toggleDark: () => void;
  setA11y: (m: A11yMode) => void;
  toggleLowData: () => void;
  setFontScale: (s: number) => void;
  toggleHighContrast: () => void;
  t: (key: string) => string;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [a11y, setA11yState] = useState<A11yMode>("normal");
  const [lowData, setLowData] = useState(false);
  const [fontScale, setFontScaleState] = useState(1);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("mhh-settings") || "{}");
      if (s.lang) setLangState(s.lang);
      if (s.dark !== undefined) setDark(s.dark);
      else setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
      if (s.a11y) setA11yState(s.a11y);
      if (s.lowData) setLowData(s.lowData);
      if (s.fontScale) setFontScaleState(s.fontScale);
      if (s.highContrast) setHighContrast(s.highContrast);
    } catch {}
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle("dark", dark);
    el.classList.toggle("a11y-dyslexia", a11y === "dyslexia");
    el.classList.toggle("a11y-lowvision", a11y === "lowvision");
    el.classList.toggle("a11y-contrast", highContrast);
    el.classList.toggle("low-data", lowData);
    el.style.fontSize = fontScale === 1 ? "" : `${fontScale * 100}%`;
    el.lang = lang;
    try {
      localStorage.setItem(
        "mhh-settings",
        JSON.stringify({ lang, dark, a11y, lowData, fontScale, highContrast })
      );
    } catch {}
  }, [lang, dark, a11y, lowData, fontScale, highContrast]);

  const value: AppState = {
    lang,
    dark,
    a11y,
    lowData,
    fontScale,
    highContrast,
    setLang: setLangState,
    toggleDark: () => setDark((d) => !d),
    setA11y: setA11yState,
    toggleLowData: () => setLowData((v) => !v),
    setFontScale: setFontScaleState,
    toggleHighContrast: () => setHighContrast((v) => !v),
    t: (key) => tr(key, lang),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
