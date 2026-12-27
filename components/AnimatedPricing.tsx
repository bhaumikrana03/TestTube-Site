"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { compare, free, plans, t, topup, LOGIN_URL } from "@/lib/content";
import { T } from "./BilingualText";
import MagneticButton from "./MagneticButton";

function Odometer({ value }: { value: number }) {
  const d = String(value).split("");
  return (<span aria-label={`₹${value}`} className="flex h-8 items-start text-2xl font-bold leading-8 tabular-nums">
    <span aria-hidden>₹</span>
    {d.map((n, i) => <span aria-hidden key={d.length - i} className="h-8 overflow-hidden"><motion.span className="block" initial={false} animate={{ y: -Number(n) * 32 }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>{[0,1,2,3,4,5,6,7,8,9].map((x) => <span key={x} className="block h-8">{x}</span>)}</motion.span></span>)}
  </span>);
}
function Cell({ v, pro }: { v: readonly [string, string]; pro?: boolean }) {
  const I = v[0] === "Locked" ? Lock : v[0] === "Included" || v[0] === "Unlocked" ? Check : null;
  return <span className={`flex items-center gap-1.5 ${I === Lock ? "text-mute" : ""}`}>{I && <I size={15} aria-hidden className={`shrink-0 ${pro ? "text-red" : ""}`} />}<span className="min-w-0 text-xs"><T v={v} /></span></span>;
}
export default function AnimatedPricing() {
  const [sel, setSel] = useState(1);
  return (<section id="pricing" className="mx-auto max-w-4xl px-5 py-24 text-center">
    <h2 className="text-3xl font-bold tracking-tight md:text-5xl"><T v={t.priceH} /></h2>
    <p className="mt-4 text-mute"><T v={free} /></p>
    <div className="my-8 flex flex-wrap items-center justify-center gap-2" aria-live="polite"><T v={t.selected} /><Odometer value={plans[sel].price} /><span>/ <T v={plans[sel].per} /></span></div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {plans.map((p, i) => <button key={p.price} onClick={() => setSel(i)} aria-pressed={sel === i} className="lift relative rounded-2xl border border-line bg-card p-5 text-left">
        {sel === i && <motion.span layoutId="plan" className="active-plan absolute -inset-px rounded-2xl" transition={{ type: "spring", stiffness: 300, damping: 28 }} />}
        <span className="relative block"><span className="block font-semibold"><T v={p.name} /></span>
        <span className="block text-sm text-mute">₹{p.price} / <T v={p.per} /></span>
        <span className="mt-3 block text-sm text-mute"><T v={p.note} /></span></span>
      </button>)}
    </div>
    <p className="mt-4 rounded-2xl border border-red/40 bg-red/10 p-4 font-medium"><T v={topup} /></p>
    <table className="mt-8 w-full table-fixed break-words text-left text-xs sm:text-sm">
      <thead><tr className="border-b border-line"><th className="w-[43%] py-3" /><th className="px-2 sm:px-4"><T v={["Free", "मुफ़्त"]} /></th><th className="px-2 text-red sm:px-4">Pro</th></tr></thead>
      <tbody>{compare.map(([f, a, b]) => <tr key={f[0]} className="border-b border-line"><th scope="row" className="px-2 py-3 font-normal sm:px-4 text-mute"><T v={f} /></th><td className="px-2 sm:px-4"><Cell v={a} /></td><td className="px-2 sm:px-4"><Cell v={b} pro /></td></tr>)}</tbody>
    </table>
    <div className="h-8" />
    <MagneticButton href={LOGIN_URL}><T v={t.start} /></MagneticButton>
  </section>);
}
