"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the element slides in from. */
  direction?: Direction;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Distance travelled in px. */
  distance?: number;
  /** Animate only once (default) or every time it scrolls into view. */
  once?: boolean;
}

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

/**
 * Scroll-reveal wrapper. Fades + slides children into view when they enter
 * the viewport. Reused across every page for consistent motion.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  distance = 24,
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();

  // Under reduced motion, render in place with no transform/blur animation.
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, filter: "blur(8px)", ...offset(direction, distance) },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
