"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Star } from "lucide-react";
import type { CoinPrice } from "@/types";
import {
  cn,
  formatCompactUsd,
  formatPercent,
  formatUsd,
} from "@/lib/utils";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";

interface PriceCardProps {
  coin: CoinPrice;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (id: string) => void;
}

/** Animated coin card: price, 24h change, market cap & volume + favourite. */
export function PriceCard({
  coin,
  index,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: PriceCardProps) {
  const up = coin.change24h >= 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(coin.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(coin.id);
        }
      }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl shadow-card transition-colors hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-arbitrum/70"
    >
      {/* Directional glow */}
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100",
          up ? "bg-emerald-500/20" : "bg-rose-500/20"
        )}
      />

      {/* Header: logo + name + favourite */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={coin.image}
            alt={`${coin.name} logo`}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full"
            unoptimized
          />
          <div>
            <p className="font-semibold text-white">{coin.name}</p>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              {coin.symbol}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label={
            isFavorite ? "Remove from watchlist" : "Add to watchlist"
          }
          aria-pressed={isFavorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(coin.id);
          }}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
            isFavorite
              ? "border-amber-400/40 bg-amber-400/10 text-amber-400"
              : "border-white/10 bg-white/5 text-slate-400 hover:text-amber-300"
          )}
        >
          <Star
            className="h-4 w-4"
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Price + change */}
      <div className="relative mt-6 flex items-end justify-between">
        <div>
          <p className="text-xs text-slate-400">Current price</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-white">
            <AnimatedNumber value={coin.price} format={formatUsd} />
          </p>
        </div>
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
            up
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-rose-500/15 text-rose-400"
          )}
        >
          {up ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {formatPercent(coin.change24h)}
        </span>
      </div>

      {/* Stats */}
      <dl className="relative mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
        <div>
          <dt className="text-xs text-slate-400">Market Cap</dt>
          <dd className="mt-0.5 font-medium text-slate-200">
            {formatCompactUsd(coin.marketCap)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">24h Volume</dt>
          <dd className="mt-0.5 font-medium text-slate-200">
            {formatCompactUsd(coin.volume24h)}
          </dd>
        </div>
      </dl>
    </motion.div>
  );
}
