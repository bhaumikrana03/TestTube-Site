"use client";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs, liveExams, nextExams, t, LOGIN_URL, type L } from "@/lib/content";
import { T } from "./BilingualText";
import Shell from "./Shell";
import IntroSplash from "./IntroSplash";
import MagneticButton from "./MagneticButton";
import ScrollPhoneShowcase from "./ScrollPhoneShowcase";
import SpotlightBento from "./SpotlightBento";
import AnimatedPricing from "./AnimatedPricing";

export default function Site({ visits, liveExams: fetched }: { visits: number | null; liveExams: string[] }) {
  const [filter, setFilter] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [revealed, setRevealed] = useState(false);
  const handleReveal = useCallback(() => setRevealed(true), []);

  const live: L[] = fetched.length ? fetched.map((n) => liveExams.find((e) => e[0] === n) ?? [n, n]) : liveExams;
  const exams = [
    ...(filter !== 2 ? live.map((e) => [e, true] as const) : []),
    ...(filter !== 1 ? nextExams.map((e) => [e, false] as const) : []),
  ];

  return (
    <Shell>
      <IntroSplash onReveal={handleReveal} />
      <main id="top" className="overflow-x-clip">
        <section className="relative flex flex-col items-center px-5 pb-10 pt-24 text-center sm:pb-16 sm:pt-32">
          <div aria-hidden className={`dome pointer-events-none absolute inset-x-0 top-0 z-0 h-[112%] ${revealed ? "anim-dome" : ""}`} />
          <div aria-hidden className={`grid-tex pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(circle,#000,transparent_70%)] ${revealed ? "anim-dome" : ""}`} />
          <div className="relative z-10 w-full max-w-3xl">
            <p className={`inline-block rounded-full border border-red/40 bg-red/10 px-3.5 py-1.5 text-center text-xs sm:text-sm ${revealed ? "anim-rise d-1" : ""}`}>
              <T v={t.badge} />
            </p>
            <h1 className={`mx-auto my-6 max-w-2xl text-balance text-4xl font-bold leading-[1.08] tracking-[-.04em] sm:text-5xl md:text-6xl ${revealed ? "anim-rise d-2" : ""}`}>
              <T v={t.h1} />
            </h1>
            <p className={`mx-auto max-w-xl text-base text-mute sm:text-lg ${revealed ? "anim-rise d-3" : ""}`}>
              <T v={t.sub} />
            </p>
            <div className={`mx-auto mt-8 flex w-full max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row ${revealed ? "anim-rise d-4" : ""}`}>
              <MagneticButton href={LOGIN_URL}>
                <T v={t.start} />
              </MagneticButton>
              <MagneticButton ghost href={`${LOGIN_URL}?install=1`}>
                <T v={t.install} />
              </MagneticButton>
            </div>
            {visits && (
              <p className={`mt-6 inline-block rounded-full border border-line px-3 py-1 text-xs text-mute ${revealed ? "anim-rise d-5" : ""}`}>
                {visits.toLocaleString("en-IN")} <T v={t.visits} />
              </p>
            )}
          </div>
        </section>

        <ScrollPhoneShowcase />

        <section id="exams" className="mx-auto max-w-5xl px-5 py-12 text-center md:py-16">
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold tracking-tight md:text-5xl">
            <T v={t.examH} />
          </h2>

          {/* Tap pill glide on exam filters */}
          <div className="my-8 inline-flex items-center gap-1 rounded-full p-1 glass-pill">
            {t.filters.map((f, i) => (
              <button
                key={f[0]}
                type="button"
                onClick={() => setFilter(i)}
                aria-pressed={filter === i}
                className={`relative min-h-[36px] whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  filter === i ? "text-bg" : "text-mute hover:text-fg"
                }`}
              >
                {filter === i && (
                  <motion.span
                    layoutId="exam-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-fg shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  <T v={f} />
                </span>
              </button>
            ))}
          </div>

          <ul className="flex flex-wrap justify-center gap-2 text-xs sm:gap-3 sm:text-sm">
            {exams.map(([e, on]) => (
              <li
                key={e[0]}
                className={`rounded-2xl border px-4 py-3 sm:px-5 sm:py-4 ${
                  on ? "border-red bg-red/10 font-semibold" : "next border-line text-mute"
                }`}
              >
                <T v={e} />
              </li>
            ))}
          </ul>
        </section>

        <SpotlightBento />

        <AnimatedPricing />

        <section id="faq" className="mx-auto max-w-3xl px-5 py-12 md:py-16">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight md:text-4xl">
            <T v={t.faqH} />
          </h2>
          <div className="space-y-3">
            {faqs.map(([q, a], i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={q[0]}
                  className="lift overflow-hidden rounded-2xl border border-line bg-card/60 [[data-theme=light]_&]:bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold sm:text-base"
                  >
                    <span>
                      <T v={q} />
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden
                      className={`shrink-0 text-mute transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-red" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm leading-relaxed text-mute">
                        <T v={a} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lift relative mx-4 mt-4 overflow-hidden rounded-[32px] border border-line bg-card px-5 py-10 text-center sm:px-8 sm:py-14 md:mx-auto md:max-w-5xl">
          <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-red/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-5xl">
              <T v={t.finalH} />
            </h2>
            <p className="mb-8 mt-4 text-mute">
              <T v={t.finalSub} />
            </p>
            <div className="mx-auto flex w-full max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
              <MagneticButton href={LOGIN_URL}>
                <T v={t.start} />
              </MagneticButton>
              <MagneticButton ghost href={`${LOGIN_URL}?install=1`}>
                <T v={t.install} />
              </MagneticButton>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}