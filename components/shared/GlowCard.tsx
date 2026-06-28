"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  /** Glow color tint. */
  glow?: "arbitrum" | "ethereum" | "accent";
}

const glowColors: Record<NonNullable<GlowCardProps["glow"]>, string> = {
  arbitrum: "40, 160, 240",
  ethereum: "98, 126, 234",
  accent: "155, 108, 255",
};

/**
 * Interactive glass card that renders a soft spotlight following the cursor.
 * Used for feature cards and benefit cards across the site.
 */
export function GlowCard({ children, className, glow = "arbitrum" }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const rgb = glowColors[glow];

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl shadow-card transition-[border-color] duration-300 hover:border-white/25",
        className
      )}
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(${rgb}, 0.14), transparent 65%)`,
        }}
      />
      {/* Brighter border + stronger blue glow on hover (250–300ms) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px rgba(${rgb}, 0.5), 0 0 42px -6px rgba(${rgb}, 0.45)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
