"use client";
import { BarChart3, BookOpen, CalendarCheck, Download, Languages, Timer, TrendingUp, Zap } from "lucide-react";
import { features, t } from "@/lib/content";
import { T } from "./BilingualText";

const icons = [CalendarCheck, TrendingUp, BarChart3, BookOpen, Languages, Timer, Zap, Download];
const spans = ["md:col-span-2", "", "", "", "", "", "", ""];

export default function SpotlightBento() {
  const move = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.querySelectorAll<HTMLElement>(".spot").forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", `${e.clientX - r.left}px`);
      c.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  };
  return (
    <section id="features" className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <h2 className="mb-8 text-balance text-center text-3xl font-bold tracking-tight md:text-5xl">
        <T v={t.featH} />
      </h2>
      <div onPointerMove={move} className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {features.map(([h, p], i) => {
          const I = icons[i];
          return (
            <article key={h[0]} className={`spot lift ${spans[i]}`}>
              <div className="p-5 sm:p-6">
                <I className="mb-5 text-red" aria-hidden />
                {i === 0 && (
                  <div className="float-right flex items-end gap-1.5" aria-label="Pro: 5 mocks a day. Free: 1.">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`grid h-12 w-6 place-items-center rounded-lg text-xs font-bold sm:w-8 ${
                          n === 1 ? "bg-red text-white" : "border border-red/50 text-red"
                        }`}
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className={`clear-both font-semibold ${i === 0 ? "text-2xl tracking-tight sm:text-4xl" : "text-xl"}`}>
                  <T v={h} />
                </h3>
                <p className="mt-2 text-sm text-mute">
                  <T v={p} />
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}