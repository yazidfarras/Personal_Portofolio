import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  as?: "div" | "li";
  amount?: number;
};

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Ink settling onto paper: content arrives slightly out of register, then snaps in. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  x = 0,
  className,
  as = "div",
  amount = 0.25,
}: Props) {
  const reduced = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, x }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Animated rule that draws itself across the measure. */
export function DrawRule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`h-px w-full origin-left ${className}`}
      initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  );
}
