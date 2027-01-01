"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { steps, t, nextExams } from "@/lib/content";
import { T, useLang } from "./BilingualText";

const showcaseExams: [string, string][] = [
  ["SSC", "एसएससी (SSC)"],
  ["Railways RRB", "रेलवे (Railways RRB)"],
  ["Police", "पुलिस (Police)"],
];

function Dashboard() {
  const { lang } = useLang();
  const [exam, setExam] = useState(0);
  const [pro, setPro] = useState(false);
  return (
    <div className="space-y-3">
      <p className="font-bold">{["Target exam", "लक्ष्य परीक्षा"][lang]}</p>
      {showcaseExams.map((e, i) => (
        <button
          key={e[0]}
          onClick={() => setExam(i)}
          aria-pressed={exam === i}
          className={`block w-full rounded-xl border p-3 text-left font-medium ${
            exam === i ? "border-red bg-blush text-red" : "border-zinc-200 bg-white"
          }`}
        >
          {e[lang]}
        </button>
      ))}
      <p className="text-[11px] text-zinc-500">
        {["More central & state exams included", "अन्य केंद्र व राज्य परीक्षाएँ शामिल"][lang]} ({nextExams.length}+)
      </p>
      <button onClick={() => setPro(!pro)} className="w-full rounded-xl bg-zinc-900 p-4 text-left text-white">
        <span className="text-3xl font-bold">{pro ? "5/5" : "1/1"}</span> {pro ? "Pro" : ["Free", "मुफ़्त"][lang]}
        <span className="mt-1 block text-[11px] text-zinc-400">
          {["Mocks left. Resets 12 AM IST. Tap to compare.", "बचे मॉक। रात 12 बजे IST रीसेट। तुलना के लिए टैप करें।"][lang]}
        </span>
      </button>
    </div>
  );
}

function Mock() {
  const { lang } = useLang();
  const [s, setS] = useState(3582);
  const [pick, setPick] = useState<number | null>(null);
  useEffect(() => {
    const id = setInterval(() => setS((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="space-y-2.5">
      <div className="flex justify-between border-b pb-2 font-bold">
        <span>{["Q 4", "प्रश्न 4"][lang]}</span>
        <span className="tabular-nums text-red">
          {Math.floor(s / 60)}:{String(s % 60).padStart(2, "0")}
        </span>
      </div>
      <p className="py-2 text-base font-semibold">{["What is 15% of 240?", "240 का 15% कितना है?"][lang]}</p>
      {[32, 36, 38, 40].map((n, i) => (
        <button
          key={n}
          onClick={() => setPick(i)}
          aria-pressed={pick === i}
          className={`block w-full rounded-xl border p-3 text-left ${
            pick === i ? "border-red bg-red text-white" : "border-zinc-200 bg-white"
          }`}
        >
          {"ABCD"[i]}. {n}
        </button>
      ))}
    </div>
  );
}

function Score() {
  const { lang } = useLang();
  const [qIdx, setQIdx] = useState(0);

  const sections: [string, string, number][] = [
    ["Reasoning", "रीज़निंग", 88],
    ["General Awareness", "सामान्य ज्ञान", 74],
    ["Mathematics", "गणित", 46],
  ];

  const reviews = [
    {
      tag: ["Q4 · Correct", "प्र.4 · सही"][lang],
      ok: true,
      q: ["15% of 240 = ?", "240 का 15% = ?"][lang],
      sol: ["10% = 24, 5% = 12 → 15% = 36.", "10% = 24, 5% = 12 → 15% = 36।"][lang],
    },
    {
      tag: ["Q7 · Wrong", "प्र.7 · गलत"][lang],
      ok: false,
      q: ["Speed = 60 km/h in m/s?", "60 किमी/घंटा = ? मी/से"][lang],
      sol: ["Multiply by 5/18 → 16.67 m/s.", "5/18 से गुणा करें → 16.67 मी/से।"][lang],
    },
  ];

  const cur = reviews[qIdx];

  return (
    <div className="space-y-2.5">
      {/* 1. Performance Insight */}
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          {["Performance Insight", "परफ़ॉर्मेंस इनसाइट"][lang]}
        </p>
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 100 100" className="h-16 w-16 shrink-0" role="img" aria-label="Sample score 72%">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#eee" strokeWidth="10" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#C63031"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={263.89}
              transform="rotate(-90 50 50)"
              initial={{ strokeDashoffset: 263.89 }}
              animate={{ strokeDashoffset: 73.89 }}
              transition={{ duration: 1 }}
            />
            <text x="50" y="57" textAnchor="middle" fontSize="22" fontWeight="700">
              72%
            </text>
          </svg>
          <div className="space-y-1 text-[11px]">
            <p className="font-semibold text-zinc-900">
              {["Accuracy: 78%", "सटीकता: 78%"][lang]}
            </p>
            <p className="text-zinc-500">
              {["Focus next: Percentage", "अगला फोकस: प्रतिशत"][lang]}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Section-Wise Performance */}
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          {["Section-Wise Performance", "सेक्शन-वार परफ़ॉर्मेंस"][lang]}
        </p>
        {sections.map(([en, hi, v]) => (
          <div key={en}>
            <div className="flex justify-between text-[11px]">
              <span>{[en, hi][lang]}</span>
              <span className="font-semibold">{v}%</span>
            </div>
            <div className="mt-0.5 h-1.5 rounded bg-zinc-100">
              <motion.div
                className="h-full origin-left rounded bg-red"
                style={{ width: `${v}%` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 3. Question Review with Solutions */}
      <div className="rounded-xl border border-red/20 bg-blush p-2.5 space-y-1.5">
        <div className="flex items-center justify-between gap-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-red">
            {["Question Review & Solutions", "प्रश्न समीक्षा और हल"][lang]}
          </p>
          <div className="flex gap-1">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                onClick={() => setQIdx(idx)}
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                  qIdx === idx ? "bg-red text-white" : "bg-white text-zinc-600"
                }`}
              >
                {idx === 0 ? "Q4" : "Q7"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span>{cur.q}</span>
          <span className={cur.ok ? "text-emerald-700" : "text-red"}>{cur.tag}</span>
        </div>
        <p className="text-[11px] leading-snug text-zinc-700">{cur.sol}</p>
      </div>
    </div>
  );
}

const screens = [Dashboard, Mock, Score];

function Phone({ i }: { i: number }) {
  const S = screens[i];
  return (
    <div className="mx-auto min-h-[540px] w-full max-w-[300px] sm:max-w-[340px] md:max-w-[290px] rounded-[44px] border-[8px] border-zinc-900 bg-zinc-100 ring-1 ring-white/15 p-4 pt-9 text-[13px] text-zinc-900 shadow-[0_24px_60px_-28px_rgba(0,0,0,.65)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.22 }}
        >
          <S />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function ScrollPhoneShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [tab, setTab] = useState(0);
  const { lang } = useLang();
  const short = [
    ["Exam", "Mock", "Score"],
    ["परीक्षा", "मॉक", "स्कोर"],
  ][lang];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.min(2, Math.floor(p * 3))));

  return (
    <section id="showcase" className="py-12 md:py-16">
      <h2 className="mx-auto max-w-2xl px-5 text-center text-3xl font-bold tracking-tight md:text-5xl">
        <T v={t.showH} />
      </h2>
      <p className="mt-2.5 text-center text-xs text-mute">
        <T v={t.sample} />
      </p>

      <div ref={ref} className="hidden h-[300vh] md:block">
        <div className="sticky top-0 mx-auto grid h-screen max-w-5xl grid-cols-2 items-center gap-10 px-5">
          <div className="space-y-8">
            {steps.map(([h, p], i) => (
              <div
                key={h[0]}
                className={`border-l-2 pl-5 transition-opacity ${step === i ? "border-red" : "border-line opacity-75"}`}
              >
                <h3 className="text-2xl font-semibold">
                  <T v={h} />
                </h3>
                <p className="mt-2 text-mute">
                  <T v={p} />
                </p>
              </div>
            ))}
          </div>
          <div className="[perspective:1200px]">
            <div
              className="scale-[.9] [transform-style:preserve-3d] transition-transform duration-500"
              style={{ transform: `rotateY(${(step - 1) * 7}deg)` }}
            >
              <Phone i={step} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Slimmer Liquid Glass + Tap Pill Glide */}
      <div className="mt-6 px-4 md:hidden">
        <div className="glass-pill mx-auto grid max-w-xs grid-cols-3 gap-1 rounded-full p-1">
          {short.map((x, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => setTab(i)}
              aria-pressed={tab === i}
              whileTap={{ scaleX: 1.04, scaleY: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
              className={`relative flex h-9 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                tab === i ? "text-white" : "text-mute hover:text-fg"
              }`}
            >
              {tab === i && (
                <motion.span
                  layoutId="showcase-tab-pill"
                  className="glass-red absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                />
              )}
              <span className="relative z-10">{x}</span>
            </motion.button>
          ))}
        </div>
        <div className="mx-auto my-4 min-h-24 max-w-sm text-center">
          <h3 className="text-xl font-semibold">
            <T v={steps[tab][0]} />
          </h3>
          <p className="mt-1 text-sm text-mute">
            <T v={steps[tab][1]} />
          </p>
        </div>
        <Phone i={tab} />
      </div>
    </section>
  );
}