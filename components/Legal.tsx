"use client";
import { useCallback, useState } from "react";
import { docs } from "@/lib/legal";
import { T } from "./BilingualText";
import Shell from "./Shell";
import IntroSplash from "./IntroSplash";

export default function Legal({ doc }: { doc: keyof typeof docs }) {
  const d = docs[doc];
  const [revealed, setRevealed] = useState(false);
  const handleReveal = useCallback(() => setRevealed(true), []);
  const splashText = doc === "privacy" ? "Privacy Policy" : "Terms & Conditions";

  return (
    <Shell>
      <IntroSplash
        key={doc}
        splashKey={doc}
        text={splashText}
        showLogo={false}
        brandAccent={false}
        onReveal={handleReveal}
      />
      <main className="relative overflow-x-clip">
        <div
          aria-hidden
          className={`dome pointer-events-none absolute inset-x-0 top-0 z-0 h-[440px] sm:h-[520px] ${
            revealed ? "anim-dome" : ""
          }`}
        />
        <div
          aria-hidden
          className={`grid-tex pointer-events-none absolute inset-x-0 top-0 z-0 h-[440px] sm:h-[520px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_70%)] ${
            revealed ? "anim-dome" : ""
          }`}
        />
        <article className="relative z-10 mx-auto max-w-3xl break-words px-5 pb-16 pt-28 leading-7 sm:pt-32">
          <h1
            className={`text-3xl font-bold tracking-tight sm:text-4xl ${
              revealed ? "anim-rise d-1" : ""
            }`}
          >
            <T v={d.title} />
          </h1>
          <p className={`mt-2 text-sm text-mute ${revealed ? "anim-rise d-2" : ""}`}>
            <T v={["Effective date: December 2026", "प्रभावी तिथि: दिसंबर 2026"]} />
          </p>
          <div className={revealed ? "anim-rise d-3" : ""}>
            {d.sections.map(([id, en, hi, a, b]) => (
              <section key={id} id={id} className="mt-10">
                <h2 className="mb-2 text-xl font-semibold">
                  <T v={[en, hi]} />
                </h2>
                <p className="whitespace-pre-line text-mute">
                  <T v={[a, b]} />
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>
    </Shell>
  );
}