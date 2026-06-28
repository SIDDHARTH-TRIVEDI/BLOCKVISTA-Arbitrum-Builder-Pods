"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useTransform,
  motion,
} from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  /** Formatter applied to the interpolated value. */
  format?: (n: number) => string;
  className?: string;
  duration?: number;
}

/**
 * Animated counter that tweens from its previous value to the new one.
 * Used for live price cards so prices "roll" when refreshed.
 */
export function AnimatedNumber({
  value,
  format = (n) => n.toFixed(2),
  className,
  duration = 0.9,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => format(latest));

  // Start from 0 the first time it enters view, then animate between updates.
  const started = useRef(false);

  useEffect(() => {
    if (!inView && !started.current) return;
    started.current = true;
    // Guard against NaN/Infinity ever reaching the animation engine.
    const target = Number.isFinite(value) ? value : 0;
    const controls = animate(motionValue, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [value, inView, motionValue, duration]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
