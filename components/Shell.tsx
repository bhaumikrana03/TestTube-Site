"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { Menu, Moon, Sun, X } from "lucide-react";
import { t, LOGIN_URL } from "@/lib/content";
import { LangProvider, LangToggle, T } from "./BilingualText";
import MagneticButton from "./MagneticButton";

const Logo = () => <>{["d", "l"].map((m) => <img key={m} src={m === "d" ? "/logo-dark.png" : "/logo.png"} alt="" width={34} height={34} className={`logo-${m} h-7 w-7 sm:h-[34px] sm:w-[34px]`} />)}</>;

export default function Shell({ children }: { children: React.ReactNode }) {
  const home = usePathname() === "/";
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light" || localStorage.getItem("theme") === "light"); }, []);
  useEffect(() => { document.documentElement.dataset.theme = light ? "light" : "dark"; }, [light]);
  const toggle = () => { localStorage.setItem("theme", light ? "dark" : "light"); setLight(!light); };
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => setActive((a) => e.isIntersecting ? e.target.id : a === e.target.id ? "" : a)), { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    let id = 0, lenis: Lenis | undefined;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ anchors: true });
      id = requestAnimationFrame(function raf(time) { lenis!.raf(time); id = requestAnimationFrame(raf); });
    }
    return () => { io.disconnect(); cancelAnimationFrame(id); lenis?.destroy(); };
  }, []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const outside = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("pointerdown", outside); addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointerdown", outside); removeEventListener("keydown", esc); };
  }, []);
  const links = t.nav.map(([id, v]) => <a key={id} href={home ? `#${id}` : `/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined} className="navlink"><T v={v} /></a>);
  const theme = <button onClick={toggle} aria-label="Toggle light or dark theme" className="grid h-11 w-11 place-items-center text-mute">{light ? <Moon size={16} /> : <Sun size={16} />}</button>;
  return (<LangProvider><MotionConfig reducedMotion="user"><div className="overflow-x-clip">
    <div aria-hidden className={`mask pointer-events-none fixed inset-x-0 top-0 z-30 h-24 transition-opacity ${scrolled ? "opacity-100" : "opacity-0"}`} />
    <header ref={bar} className="fixed inset-x-3 top-3 z-40 mx-auto flex max-w-5xl items-center justify-between gap-1 rounded-full border border-line bg-bg/85 px-2 py-1.5 sm:px-3 backdrop-blur-xl">
      <Link href="/" className="flex min-h-[44px] items-center gap-1 text-sm font-bold sm:gap-2 sm:text-base"><Logo /><span>Test<span className="text-red">Tube</span></span></Link>
      <nav className="hidden gap-2 text-sm text-mute md:flex">{links}</nav>
      <div className="flex items-center gap-1 sm:gap-2">
        <div className="hidden md:block">{theme}</div>
        <LangToggle /><MagneticButton small href={LOGIN_URL}><T v={t.signIn} /></MagneticButton>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu" className="grid h-11 w-10 place-items-center md:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && <nav id="menu" className="absolute right-0 top-full mt-2 flex w-56 flex-col rounded-2xl border border-line bg-bg p-2 shadow-xl md:hidden">{links}<div className="border-t border-line">{theme}</div></nav>}
    </header>
    {children}
    <footer className="mx-auto flex max-w-5xl flex-col items-start gap-6 break-words sm:flex-row sm:items-center sm:justify-between px-5 py-10 text-sm text-mute">
      <div><p className="flex items-center gap-2 text-fg"><Logo /> testtube.co.in</p><p className="mt-2">© 2026 TestTube · <T v={["A product of Baba Enterprise", "Baba Enterprise का उत्पाद"]} /></p></div>
      <nav className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-2"><Link href="/privacy" className="navlink"><T v={["Privacy Policy", "गोपनीयता नीति"]} /></Link><Link href="/terms" className="navlink"><T v={["Terms & Conditions", "नियम और शर्तें"]} /></Link><a href="mailto:support@testtube.co.in" className="navlink"><T v={["Contact", "संपर्क"]} /></a></nav>
    </footer>
  </div></MotionConfig></LangProvider>);
}
