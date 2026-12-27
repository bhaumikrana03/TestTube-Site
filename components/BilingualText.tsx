"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { L } from "@/lib/content";

type Lang = 0 | 1;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 0, setLang: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>(0);
  useEffect(() => { try { if (localStorage.getItem("lang") === "1") set(1); } catch {} }, []);
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", String(l)); } catch {} };
  useEffect(() => { document.documentElement.lang = lang ? "hi" : "en"; }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
export function T({ v }: { v: L }) {
  const { lang } = useLang();
  const off = useReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" };
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={lang} initial={off} animate={{ opacity: 1, filter: "blur(0px)" }} exit={off} transition={{ duration: 0.18 }}>{v[lang]}</motion.span>
    </AnimatePresence>
  );
}
export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className="flex rounded-full border border-line p-0.5 text-xs">
      {["EN", "हिंदी"].map((x, i) => (
        <button key={x} onClick={() => setLang(i as Lang)} aria-pressed={lang === i} className={`relative min-h-[44px] whitespace-nowrap rounded-full px-2 sm:px-2.5 ${lang === i ? "text-white" : "text-mute"}`}>
          {lang === i && <motion.span layoutId="lang" className="absolute inset-0 rounded-full bg-red" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
          <span className="relative">{x}</span>
        </button>
      ))}
    </div>
  );
}
