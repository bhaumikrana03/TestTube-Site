"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { steps, t, liveExams, nextExams } from "@/lib/content";
import { T, useLang } from "./BilingualText";

function Dashboard() {
  const { lang } = useLang();
  const [exam, setExam] = useState(0);
  const [pro, setPro] = useState(false);
  return (
    <div className="space-y-3">
      <p className="font-bold">{["Target exam", "लक्ष्य परीक्षा"][lang]}</p>
      {liveExams.map((e, i) => (
        <button
          key={e[0]}
          onClick={() => setExam(i)}
          aria-pressed={exam === i}
          className={`block w-full rounded-xl border p-3 text-left ${exam === i ? "border-red bg-blush text-red" : "border-zinc-200"}`}
        >
          {e[lang]}
        </button>
      ))}
      <p className="text-[11px] text-zinc-500">
        {["More all-India exams coming next", "और अखिल भारतीय परीक्षाएँ जल्द"][lang]} ({nextExams.length}+)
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
          className={`block w-full rounded-xl border p-3 text-left ${pick === i ? "border-red bg-red text-white" : "border-zinc-200"}`}
        >
          {"ABCD"[i]}. {n}
        </button>
      ))}
    </div>
  );
}

function Score() {
  const { lang } = useLang();
  const bars: [string, string, number][] = [
    ["Reasoning (strongest)", "रीज़निंग (सबसे मज़बूत)", 88],
    ["Maths (weakest)", "गणित (सबसे कमज़ोर)", 46],
    ["Topic: Percentage", "टॉपिक: प्रतिशत", 33],
  ];
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 100 100" className="mx-auto w-28" role="img" aria-label="Sample score 72%">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#eee" strokeWidth="9" />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#C63031"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={263.89}
          transform="rotate(-90 50 50)"
          initial={{ strokeDashoffset: 263.89 }}
          animate={{ strokeDashoffset: 73.89 }}
          transition={{ duration: 1 }}
        />
        <text x="50" y="57" textAnchor="middle" fontSize="20" fontWeight="700">
          72%
        </text>
      </svg>
      {bars.map(([en, hi, v]) => (
        <div key={en}>
          <div className="flex justify-between text-[11px]">
            <span>{[en, hi][lang]}</span>
            <span>{v}%</span>
          </div>
          <div className="h-1.5 rounded bg-zinc-100">
            <motion.div
              className="h-full origin-left rounded bg-red"
              style={{ width: `${v}%` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
            />
          </div>
        </div>
      ))}
      <p className="rounded-xl bg-blush p-3 text-[12px]">
        {["Solution: 10% of 240 = 24, 5% = 12, so 15% = 36.", "हल: 240 का 10% = 24, 5% = 12, इसलिए 15% = 36।"][lang]}
      </p>
    </div>
  );
}

const screens = [Dashboard, Mock, Score];

function Phone({ i }: { i: number }) {
  const S = screens[i];
  return (
    <div className="mx-auto min-h-[560px] w-full max-w-[300px] sm:max-w-[340px] md:max-w-[280px] rounded-[44px] border-[8px] border-zinc-900 bg-zinc-100 ring-1 ring-white/15 p-4 pt-10 text-[13px] text-zinc-900 shadow-[0_24px_60px_-28px_rgba(0,0,0,.65)]">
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
    <section id="showcase" className="py-24">
      <h2 className="mx-auto max-w-2xl px-5 text-center text-3xl font-bold tracking-tight md:text-5xl">
        <T v={t.showH} />
      </h2>
      <p className="mt-3 text-center text-xs text-mute">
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
      <div className="mt-8 px-4 md:hidden">
        <div className="mx-auto grid max-w-sm grid-cols-3 gap-2">
          {short.map((x, i) => (
            <button
              key={i}
              onClick={() => setTab(i)}
              aria-pressed={tab === i}
              className={`min-h-[44px] rounded-full border text-sm ${tab === i ? "border-red bg-red text-white" : "border-line"}`}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="mx-auto my-5 min-h-28 max-w-sm text-center">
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