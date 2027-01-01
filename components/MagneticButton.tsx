"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Props = {
  href?: string;
  onClick?: () => void;
  ghost?: boolean;
  small?: boolean;
  children: React.ReactNode;
};

export default function MagneticButton({ href, onClick, ghost, small, children }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const reduce = useReducedMotion();
  const clamp = (n: number) => Math.max(-10, Math.min(10, n * 0.25));

  const sizeClass = small
    ? "h-8 sm:h-9 whitespace-nowrap px-3.5 sm:px-4 text-xs sm:text-sm"
    : "h-11 px-6 text-sm";

  const glassClass = ghost ? "glass-neutral" : "glass-red";

  const props = {
    onClick,
    style: { x: sx, y: sy },
    whileTap: { scaleX: 0.96, scaleY: 0.92 },
    transition: { type: "spring" as const, stiffness: 500, damping: 24 },
    onPointerMove: (e: React.PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      x.set(clamp(e.clientX - r.left - r.width / 2));
      y.set(clamp(e.clientY - r.top - r.height / 2));
    },
    onPointerLeave: () => {
      x.set(0);
      y.set(0);
    },
    className: `inline-flex items-center justify-center rounded-full text-center font-semibold select-none ${sizeClass} ${glassClass}`,
  };

  return href ? (
    <motion.a href={href} {...props}>
      {children}
    </motion.a>
  ) : (
    <motion.button type="button" {...props}>
      {children}
    </motion.button>
  );
}