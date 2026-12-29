"use client";
import { useEffect, useState } from "react";

const playedPages = new Set<string>();

type IntroSplashProps = {
  text?: string;
  subtitle?: string;
  splashKey?: string;
  showLogo?: boolean;
  brandAccent?: boolean;
  onReveal?: () => void;
};

export default function IntroSplash({
  text = "TestTube",
  subtitle = "A product of Baba Enterprise",
  splashKey = "home",
  showLogo = true,
  brandAccent = true,
  onReveal,
}: IntroSplashProps) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"logo" | "typing" | "glow" | "exit" | "done">(() =>
    playedPages.has(splashKey) ? "done" : showLogo ? "logo" : "typing"
  );

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as { standalone?: boolean }).standalone));

    if (
      playedPages.has(splashKey) ||
      isStandalone ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      playedPages.add(splashKey);
      setPhase("done");
      onReveal?.();
      return;
    }

    let typer: ReturnType<typeof setInterval> | undefined;
    const typeStart = showLogo ? 460 : 140;
    const charDelay = Math.min(75, Math.max(42, Math.round(780 / text.length)));
    const typingDuration = text.length * charDelay;
    const glowAt = typeStart + typingDuration + 120;
    const exitAt = glowAt + (subtitle ? 1500 : 1200);
    const doneAt = exitAt + 850;

    const typeStartTimer = setTimeout(() => {
      setPhase("typing");
      let i = 0;
      typer = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length && typer) clearInterval(typer);
      }, charDelay);
    }, typeStart);

    const glowTimer = setTimeout(() => setPhase("glow"), glowAt);

    const exitTimer = setTimeout(() => {
      setPhase("exit");
      onReveal?.();
    }, exitAt);

    const doneTimer = setTimeout(() => {
      playedPages.add(splashKey);
      setPhase("done");
    }, doneAt);

    return () => {
      clearTimeout(typeStartTimer);
      if (typer) clearInterval(typer);
      clearTimeout(glowTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [text, subtitle, splashKey, showLogo, onReveal]);

  if (phase === "done") return null;

  const typed = text.slice(0, count);
  const glowing = phase === "glow" || phase === "exit";
  const isLongTitle = text.length > 10;

  return (
    <div
      aria-hidden="true"
      className={`splash-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-5 ${
        phase === "exit" ? "splash-exit pointer-events-none" : ""
      }`}
    >
      <div className={`splash-gold-aura pointer-events-none absolute ${glowing ? "is-glowing" : ""}`} />

      <div
        className={`relative z-10 flex flex-col items-center gap-4 transition-all duration-1000 ${
          glowing ? "splash-brand-warm scale-[1.02]" : ""
        }`}
      >
        {showLogo && (
          <div className="splash-logo-wrap">
            <img
              src="/logo.png"
              alt="TestTube"
              width={80}
              height={80}
              className="h-16 w-16 rounded-2xl object-contain sm:h-20 sm:w-20"
            />
          </div>
        )}

        <div className="flex flex-col items-center gap-2">
          <div
            className={`relative whitespace-nowrap font-bold tracking-[-0.03em] ${
              isLongTitle ? "text-2xl sm:text-4xl md:text-5xl" : "text-4xl sm:text-6xl"
            }`}
          >
            <span className="invisible select-none">{text}</span>
            <span className="absolute inset-0 flex items-center">
              {brandAccent ? (
                <>
                  <span>{typed.slice(0, 4)}</span>
                  <span style={{ color: "var(--accent)" }}>{typed.slice(4)}</span>
                </>
              ) : (
                <span>{typed}</span>
              )}
              {phase === "typing" && (
                <span className="splash-caret ml-0.5 inline-block h-[0.88em] w-[2px] rounded-full" />
              )}
            </span>
          </div>

          {subtitle && (
            <p
              className={`text-xs font-medium tracking-[0.06em] transition-all duration-700 ease-out sm:text-sm ${
                glowing
                  ? "translate-y-0 opacity-75 blur-0"
                  : "translate-y-2.5 opacity-0 blur-[3px]"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}