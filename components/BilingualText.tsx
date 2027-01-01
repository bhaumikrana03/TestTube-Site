"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { L } from "@/lib/content";

type Lang = 0 | 1;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 0, setLang: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>(0);
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "1") set(1);
    } catch {}
  }, []);
  const setLang = (l: Lang) => {
    set(l);
    try {
      localStorage.setItem("lang", String(l));
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang ? "hi" : "en";
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function T({ v }: { v: L }) {
  const { lang } = useLang();
  const off = useReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" };
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={lang}
        initial={off}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={off}
        transition={{ duration: 0.18 }}
      >
        {v[lang]}
      </motion.span>
    </AnimatePresence>
  );
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="glass-pill inline-flex items-center rounded-full p-0.5 text-[11px] sm:text-xs"
    >
      {["EN", "हिंदी"].map((x, i) => (
        <motion.button
          key={x}
          type="button"
          onClick={() => setLang(i as Lang)}
          aria-pressed={lang === i}
          whileTap={{ scaleX: 1.08, scaleY: 0.86 }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
          className={`relative flex h-7 sm:h-8 items-center justify-center whitespace-nowrap rounded-full px-2.5 font-medium transition-colors ${
            lang === i ? "text-white" : "text-mute hover:text-fg"
          }`}
        >
          {lang === i && (
            <motion.span
              layoutId="lang"
              className="glass-red absolute inset-0 rounded-full"
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
            />
          )}
          <span className="relative z-10">{x}</span>
        </motion.button>
      ))}
    </div>
  );
}