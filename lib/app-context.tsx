"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Lang, tr } from "./translations";

type A11yMode = "normal" | "dyslexia" | "lowvision";

interface AppState {
  lang: Lang;
  dark: boolean;
  a11y: A11yMode;
  lowData: boolean;
  setLang: (l: Lang) => void;
  toggleDark: () => void;
  setA11y: (m: A11yMode) => void;
  toggleLowData: () => void;
  t: (key: string) => string;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [a11y, setA11yState] = useState<A11yMode>("normal");
  const [lowData, setLowData] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("mhh-settings") || "{}");
      if (s.lang) setLangState(s.lang);
      if (s.dark !== undefined) setDark(s.dark);
      else setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
      if (s.a11y) setA11yState(s.a11y);
      if (s.lowData) setLowData(s.lowData);
    } catch {}
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle("dark", dark);
    el.classList.toggle("a11y-dyslexia", a11y === "dyslexia");
    el.classList.toggle("a11y-lowvision", a11y === "lowvision");
    el.classList.toggle("low-data", lowData);
    el.lang = lang;
    try {
      localStorage.setItem("mhh-settings", JSON.stringify({ lang, dark, a11y, lowData }));
    } catch {}
  }, [lang, dark, a11y, lowData]);

  const value: AppState = {
    lang,
    dark,
    a11y,
    lowData,
    setLang: setLangState,
    toggleDark: () => setDark((d) => !d),
    setA11y: setA11yState,
    toggleLowData: () => setLowData((v) => !v),
    t: (key) => tr(key, lang),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
