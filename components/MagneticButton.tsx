"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Props = { href?: string; onClick?: () => void; ghost?: boolean; small?: boolean; children: React.ReactNode };
export default function MagneticButton({ href, onClick, ghost, small, children }: Props) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  const reduce = useReducedMotion();
  const clamp = (n: number) => Math.max(-10, Math.min(10, n * 0.25));
  const props = {
    onClick,
    style: { x: sx, y: sy },
    whileTap: { scale: 0.96, boxShadow: "0 0 28px rgba(198,48,49,.7)" },
    onPointerMove: (e: React.PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      x.set(clamp(e.clientX - r.left - r.width / 2)); y.set(clamp(e.clientY - r.top - r.height / 2));
    },
    onPointerLeave: () => { x.set(0); y.set(0); },
    className: `inline-flex items-center justify-center min-h-[44px] rounded-full py-2.5 text-center text-sm ${small ? "whitespace-nowrap px-3 sm:px-5" : "px-5"} font-semibold ${ghost ? "ghost border" : "bg-red text-white hover:bg-[#a92627]"}`,
  };
  return href ? <motion.a href={href} {...props}>{children}</motion.a> : <motion.button type="button" {...props}>{children}</motion.button>;
}
