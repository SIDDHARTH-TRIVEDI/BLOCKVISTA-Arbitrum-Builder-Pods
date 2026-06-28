"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Gauge,
  Hammer,
  ShieldAlert,
  ShieldCheck,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ChainBlock, SimStats } from "@/hooks/useBlockchain";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { cn, formatInt } from "@/lib/utils";

interface StatDef {
  label: string;
  value: number;
  format: (n: number) => string;
  icon: LucideIcon;
  accent: string;
}

/** Animated statistics row for the simulator laboratory. */
export function SimulatorStats({
  stats,
  difficulty,
  chain,
}: {
  stats: SimStats;
  difficulty: number;
  chain: ChainBlock[];
}) {
  const minedCount = chain.filter((b) => b.storedHash !== null).length;
  const invalidated = chain.filter(
    (b) => b.storedHash !== null && !b.valid
  ).length;
  const validCount = chain.filter((b) => b.valid).length;
  const integrityScore =
    chain.length === 0 ? 100 : Math.round((validCount / chain.length) * 100);

  const defs: StatDef[] = [
    {
      label: "Mining Attempts",
      value: stats.miningAttempts,
      format: (n) => formatInt(Math.round(n)),
      icon: Hammer,
      accent: "text-arbitrum",
    },
    {
      label: "Current Difficulty",
      value: difficulty,
      format: (n) => `${Math.round(n)} zeros`,
      icon: Gauge,
      accent: "text-ethereum",
    },
    {
      label: "Hash Rate (sim.)",
      value: stats.hashRate,
      format: (n) => `${formatInt(Math.round(n))} H/s`,
      icon: Zap,
      accent: "text-accent",
    },
    {
      label: "Verification Time",
      value: stats.verificationTimeMs,
      format: (n) => `${n.toFixed(1)} ms`,
      icon: Timer,
      accent: "text-arbitrum",
    },
    {
      label: "Blocks Mined",
      value: minedCount,
      format: (n) => formatInt(Math.round(n)),
      icon: Activity,
      accent: "text-emerald-400",
    },
    {
      label: "Blocks Invalidated",
      value: invalidated,
      format: (n) => formatInt(Math.round(n)),
      icon: ShieldAlert,
      accent: invalidated > 0 ? "text-rose-400" : "text-slate-400",
    },
    {
      label: "Integrity Score",
      value: integrityScore,
      format: (n) => `${Math.round(n)}%`,
      icon: ShieldCheck,
      accent:
        integrityScore === 100
          ? "text-emerald-400"
          : integrityScore >= 50
            ? "text-amber-400"
            : "text-rose-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
      {defs.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 text-slate-400">
            <s.icon className={cn("h-4 w-4", s.accent)} />
            <span className="text-[11px] font-medium leading-tight">
              {s.label}
            </span>
          </div>
          <p className="mt-2 text-lg font-bold text-white">
            <AnimatedNumber value={s.value} format={s.format} duration={0.7} />
          </p>
        </motion.div>
      ))}
    </div>
  );
}
