"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import { Menu, Moon, Sun, X } from "lucide-react";
import { t, LOGIN_URL } from "@/lib/content";
import { LangProvider, LangToggle, T } from "./BilingualText";
import MagneticButton from "./MagneticButton";

const Logo = ({ small }: { small?: boolean }) => (
  <>
    {["d", "l"].map((m) => (
      <img
        key={m}
        src={m === "d" ? "/logo-dark.png" : "/logo.png"}
        alt=""
        width={40}
        height={40}
        className={`logo-${m} shrink-0 ${small ? "h-7 w-7" : "h-8 w-8 sm:h-9 sm:w-9"}`}
      />
    ))}
  </>
);

export default function Shell({ children }: { children: React.ReactNode }) {
  const home = usePathname() === "/";
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light" || localStorage.getItem("theme") === "light");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextLight = !light;
    const apply = () => {
      localStorage.setItem("theme", nextLight ? "light" : "dark");
      document.documentElement.dataset.theme = nextLight ? "light" : "dark";
      setLight(nextLight);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || 0;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => setActive((a) => (e.isIntersecting ? e.target.id : a === e.target.id ? "" : a))),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    let id = 0,
      lenis: Lenis | undefined;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ anchors: true });
      id = requestAnimationFrame(function raf(time) {
        lenis!.raf(time);
        id = requestAnimationFrame(raf);
      });
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
      lenis?.destroy();
    };
  }, []);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const outside = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointerdown", outside);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", esc);
    };
  }, []);

  const links = t.nav.map(([id, v]) => (
    <a
      key={id}
      href={home ? `#${id}` : `/#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className="navlink"
    >
      <T v={v} />
    </a>
  ));

  const theme = (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scaleX: 0.86, scaleY: 0.82 }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      aria-label="Toggle light or dark theme"
      className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:bg-fg/5 hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={light ? "moon" : "sun"}
          initial={{ rotate: -60, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 60, scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid place-items-center"
        >
          {light ? <Moon size={16} /> : <Sun size={16} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );

  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <div className="overflow-x-clip">
          <div
            aria-hidden
            className={`mask pointer-events-none fixed inset-x-0 top-0 z-30 h-24 transition-opacity ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
          <AnimatePresence>
            {open && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[35] bg-black/45 backdrop-blur-[2px] md:hidden"
              />
            )}
          </AnimatePresence>
          <header
            ref={bar}
            className="fixed inset-x-3 top-3 z-40 mx-auto flex max-w-5xl items-center justify-between gap-1 rounded-full border border-line bg-bg/80 px-2.5 py-1.5 backdrop-blur-xl sm:px-3"
          >
            <Link
              href="/"
              className="flex min-h-[40px] shrink-0 items-center gap-1.5 text-base font-bold tracking-tight sm:gap-2 sm:text-lg"
            >
              <Logo />
              <span>
                Test<span className="text-red">Tube</span>
              </span>
            </Link>
            <nav className="hidden gap-2 text-sm text-mute md:flex">{links}</nav>
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="hidden md:block">{theme}</div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <LangToggle />
                <MagneticButton small href={LOGIN_URL}>
                  <T v={t.signIn} />
                </MagneticButton>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="menu"
                aria-label="Menu"
                className="grid h-9 w-9 place-items-center rounded-full md:hidden"
              >
                {open ? <X size={19} /> : <Menu size={19} />}
              </motion.button>
            </div>

            {/* Origin-aware mobile menu */}
            <AnimatePresence>
              {open && (
                <motion.nav
                  id="menu"
                  initial={{ opacity: 0, scale: 0.88, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -6 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="glass-menu absolute right-0 top-full mt-2 flex w-56 origin-top-right flex-col rounded-2xl p-2 md:hidden"
                >
                  {links}
                  <div className="mt-1 flex items-center justify-between border-t border-line px-2 pt-2">
                    <span className="text-xs text-mute">Theme</span>
                    {theme}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </header>
          {children}
          <footer className="mx-auto flex max-w-5xl flex-col items-start gap-6 break-words px-5 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 text-fg">
                <Logo small /> testtube.co.in
              </p>
              <p className="mt-2">
                © 2026 TestTube · <T v={["A product of Baba Enterprise", "Baba Enterprise का उत्पाद"]} />
              </p>
            </div>
            <nav className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-2">
              <Link href="/privacy" className="navlink">
                <T v={["Privacy Policy", "गोपनीयता नीति"]} />
              </Link>
              <Link href="/terms" className="navlink">
                <T v={["Terms & Conditions", "नियम और शर्तें"]} />
              </Link>
              <a href="mailto:support@testtube.co.in" className="navlink">
                <T v={["Contact", "संपर्क"]} />
              </a>
            </nav>
          </footer>
        </div>
      </MotionConfig>
    </LangProvider>
  );
}