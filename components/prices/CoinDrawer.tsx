"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCoinChart, useCoinDetail } from "@/hooks/useMarketData";
import type { ChartRange, CoinDetail } from "@/types";
import {
  cn,
  formatCompactNumber,
  formatCompactUsd,
  formatPercent,
  formatUsd,
} from "@/lib/utils";
import { PriceChart } from "./PriceChart";

const RANGES: ChartRange[] = ["1H", "24H", "7D", "30D", "90D", "1Y", "MAX"];

interface CoinDrawerProps {
  coinId: string | null;
  onClose: () => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

/** Slide-over drawer showing full coin detail + interactive chart. */
export function CoinDrawer({
  coinId,
  onClose,
  isFavorite,
  onToggleFavorite,
}: CoinDrawerProps) {
  const [range, setRange] = useState<ChartRange>("7D");
  const detail = useCoinDetail(coinId);
  const chart = useCoinChart(coinId, range);

  // Reset range + lock body scroll while the drawer is open.
  useEffect(() => {
    if (!coinId) return;
    setRange("7D");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [coinId, onClose]);

  const coin = detail.data;
  const fav = coinId ? isFavorite(coinId) : false;

  return (
    <AnimatePresence>
      {coinId && (
        <div className="fixed inset-0 z-[70]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-base/95 backdrop-blur-2xl"
          >
            {/* Sticky header */}
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              {detail.loading || !coin ? (
                <div className="flex items-center gap-3">
                  <div className="skeleton h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <div className="skeleton h-4 w-32 rounded" />
                    <div className="skeleton h-3 w-16 rounded" />
                  </div>
                </div>
              ) : (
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
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-white">
                        {coin.name}
                      </h2>
                      {coin.rank != null && (
                        <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                          Rank #{coin.rank}
                        </span>
                      )}
                    </div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      {coin.symbol}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                {coinId && (
                  <button
                    type="button"
                    aria-label={fav ? "Remove from watchlist" : "Add to watchlist"}
                    onClick={() => onToggleFavorite(coinId)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
                      fav
                        ? "border-amber-400/40 bg-amber-400/10 text-amber-400"
                        : "border-white/10 bg-white/5 text-slate-400 hover:text-amber-300"
                    )}
                  >
                    <Star className="h-4 w-4" fill={fav ? "currentColor" : "none"} />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto p-5">
              {detail.error && !coin ? (
                <div className="flex flex-col items-center gap-3 py-16 text-center text-sm text-slate-400">
                  <AlertCircle className="h-7 w-7 text-rose-400" />
                  <p>{detail.error}</p>
                  <button
                    onClick={detail.refetch}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-white hover:border-arbitrum/50"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <>
                  {/* Price headline */}
                  {coin ? (
                    <PriceHeadline coin={coin} />
                  ) : (
                    <div className="space-y-2">
                      <div className="skeleton h-9 w-40 rounded" />
                      <div className="skeleton h-4 w-56 rounded" />
                    </div>
                  )}

                  {/* Range tabs */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {RANGES.map((r) => (
                      <button
                        key={r}
                        onClick={() => setRange(r)}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                          range === r
                            ? "bg-arbitrum/15 text-arbitrum ring-1 ring-arbitrum/40"
                            : "bg-white/5 text-slate-400 hover:text-white"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>

                  {/* Chart */}
                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-2">
                    <PriceChart
                      points={chart.data ?? []}
                      range={range}
                      loading={chart.loading}
                      error={chart.error}
                      onRetry={chart.refetch}
                    />
                  </div>

                  {/* Stats */}
                  {coin && <StatsGrid coin={coin} />}

                  {/* Description */}
                  {coin && (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-white">
                        About {coin.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {coin.description}
                      </p>
                      {coin.homepage && (
                        <a
                          href={coin.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-arbitrum hover:underline"
                        >
                          Official website
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function PriceHeadline({ coin }: { coin: CoinDetail }) {
  const up = coin.change24h >= 0;
  return (
    <div>
      <p className="text-3xl font-bold tracking-tight text-white">
        {formatUsd(coin.price)}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        <Change label="24h" value={coin.change24h} />
        <Change label="7d" value={coin.change7d} />
      </div>
    </div>
  );
}

function Change({ label, value }: { label: string; value: number }) {
  const up = value >= 0;
  return (
    <span
      className={cn(
        "flex items-center gap-1 rounded-full px-2 py-1 font-semibold",
        up ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"
      )}
    >
      {up ? (
        <ArrowUpRight className="h-3 w-3" />
      ) : (
        <ArrowDownRight className="h-3 w-3" />
      )}
      {formatPercent(value)}
      <span className="font-normal text-slate-400">{label}</span>
    </span>
  );
}

function StatsGrid({ coin }: { coin: CoinDetail }) {
  const stats = [
    { label: "Market Cap", value: formatCompactUsd(coin.marketCap) },
    { label: "24h Volume", value: formatCompactUsd(coin.volume24h) },
    {
      label: "Circulating Supply",
      value: `${formatCompactNumber(coin.circulatingSupply)} ${coin.symbol}`,
    },
    { label: "Market Rank", value: coin.rank != null ? `#${coin.rank}` : "—" },
    {
      label: "All-Time High",
      value: formatUsd(coin.ath),
      sub: formatPercent(coin.athChange),
      subPositive: coin.athChange >= 0,
    },
    {
      label: "All-Time Low",
      value: formatUsd(coin.atl),
      sub: formatPercent(coin.atlChange),
      subPositive: coin.atlChange >= 0,
    },
  ];
  return (
    <dl className="mt-6 grid grid-cols-2 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          <dt className="text-xs text-slate-400">{s.label}</dt>
          <dd className="mt-1 text-sm font-semibold text-white">{s.value}</dd>
          {s.sub && (
            <dd
              className={cn(
                "text-xs",
                s.subPositive ? "text-emerald-400" : "text-rose-400"
              )}
            >
              {s.sub} from now
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
