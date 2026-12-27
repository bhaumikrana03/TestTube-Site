"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { installSteps, t, LOGIN_URL } from "@/lib/content";
import { T } from "./BilingualText";
import MagneticButton from "./MagneticButton";

export default function InstallAppModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (!open) return;
    const ua = navigator.userAgent;
    setTab(/iPhone|iPad/.test(ua) ? 1 : /Android/.test(ua) ? 0 : 2);
    ref.current?.showModal(); // native focus trap and Escape handling
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (<AnimatePresence>{open && (
    <motion.dialog ref={ref} data-lenis-prevent onClose={onClose} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} aria-label="Install TestTube"
      className="w-[min(92vw,460px)] rounded-3xl border border-line bg-bg p-6 text-fg backdrop:bg-black/70">
      <button onClick={onClose} aria-label="Close" className="ml-auto grid h-11 w-11 place-items-center"><X /></button>
      <h2 className="mb-4 text-2xl font-bold"><T v={t.install} /></h2>
      <div className="flex gap-2">{installSteps.map((d, i) => <button key={d.device} onClick={() => setTab(i)} aria-pressed={tab === i} className={`min-h-[44px] rounded-full px-4 text-sm ${tab === i ? "bg-red text-white" : "border border-line"}`}>{d.device}</button>)}</div>
      <ol className="my-5 space-y-3">{installSteps[tab].steps.map((s, i) => <li key={s[0]} className="flex gap-3 rounded-xl border border-line bg-card p-4"><b className="text-red">{i + 1}</b><span><T v={s} /></span></li>)}</ol>
      <MagneticButton href={LOGIN_URL}><T v={t.launch} /></MagneticButton>
    </motion.dialog>)}</AnimatePresence>);
}
