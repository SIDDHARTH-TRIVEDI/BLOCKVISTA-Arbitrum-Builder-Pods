"use client";

import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  Bitcoin,
  Coins,
  Gauge,
  Globe2,
  Layers3,
  type LucideIcon,
} from "lucide-react";
import { useGlobalMarket } from "@/hooks/useMarketData";
import {
  cn,
  formatCompactNumber,
  formatCompactUsd,
  formatInt,
  formatPercent,
} from "@/lib/utils";

interface Stat {
  label: string;
  value: string;
  icon: LucideIcon;
  sub?: { text: string; positive?: boolean };
  accent: string;
}

/** Map the Fear & Greed value (0–100) to a colour. */
function fearGreedColor(value: number): string {
  if (value >= 75) return "text-emerald-400";
  if (value >= 55) return "text-lime-400";
  if (value >= 45) return "text-amber-400";
  if (value >= 25) return "text-orange-400";
  return "text-rose-400";
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
    >
      <div className="flex items-center gap-2 text-slate-400">
        <stat.icon className={cn("h-4 w-4", stat.accent)} />
        <span className="text-xs font-medium">{stat.label}</span>
      </div>
      <p className="mt-2 text-lg font-bold text-white">{stat.value}</p>
      {stat.sub && (
        <p
          className={cn(
            "mt-0.5 text-xs",
            stat.sub.positive === undefined
              ? "text-slate-400"
              : stat.sub.positive
                ? "text-emerald-400"
                : "text-rose-400"
          )}
        >
          {stat.sub.text}
        </p>
      )}
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="skeleton h-3.5 w-24 rounded" />
      <div className="skeleton mt-3 h-5 w-20 rounded" />
      <div className="skeleton mt-2 h-3 w-16 rounded" />
    </div>
  );
}

/** Global market overview: dominance, sentiment, cap, volume, counts. */
export function MarketOverview() {
  const { data, loading, error, refetch } = useGlobalMarket();

  if (error && !data) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
        <span className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-rose-400" />
          Couldn’t load the market overview.
        </span>
        <button
          onClick={refetch}
          className="font-semibold text-rose-100 underline underline-offset-2 hover:text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!data) return null;

  const stats: Stat[] = [
    {
      label: "Global Market Cap",
      value: formatCompactUsd(data.totalMarketCap),
      icon: Globe2,
      accent: "text-arbitrum",
      sub: {
        text: `${formatPercent(data.marketCapChange24h)} (24h)`,
        positive: data.marketCapChange24h >= 0,
      },
    },
    {
      label: "24h Volume",
      value: formatCompactUsd(data.totalVolume),
      icon: Activity,
      accent: "text-ethereum",
    },
    {
      label: "BTC Dominance",
      value: `${data.btcDominance.toFixed(1)}%`,
      icon: Bitcoin,
      accent: "text-amber-400",
    },
    {
      label: "Fear & Greed",
      value: data.fearGreed ? `${data.fearGreed.value}` : "N/A",
      icon: Gauge,
      accent: data.fearGreed
        ? fearGreedColor(data.fearGreed.value)
        : "text-slate-400",
      sub: data.fearGreed
        ? { text: data.fearGreed.label }
        : { text: "Unavailable" },
    },
    {
      label: "Cryptocurrencies",
      value: formatCompactNumber(data.activeCryptos),
      icon: Coins,
      accent: "text-accent",
    },
    {
      label: "Active Markets",
      value: formatInt(data.markets),
      icon: Layers3,
      accent: "text-arbitrum",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat, i) => (
        <StatCard key={stat.label} stat={stat} index={i} />
      ))}
    </div>
  );
}
