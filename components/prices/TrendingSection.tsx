"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, TrendingUp } from "lucide-react";
import { useTrending } from "@/hooks/useMarketData";
import { cn, formatPercent } from "@/lib/utils";

/** Horizontal strip of trending coins from CoinGecko. */
export function TrendingSection({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  const { data, loading, error, refetch } = useTrending();

  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <Flame className="h-4 w-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">Trending now</h3>
        <span className="text-xs text-slate-500">· most searched on CoinGecko</span>
      </div>

      {error && !data ? (
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-400">
          Couldn’t load trending coins.
          <button
            onClick={refetch}
            className="font-semibold text-arbitrum hover:underline"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {loading && !data
            ? Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="skeleton h-[58px] w-44 flex-none rounded-xl"
                />
              ))
            : (data ?? []).map((coin, i) => {
                const up = (coin.change24h ?? 0) >= 0;
                return (
                  <motion.button
                    key={coin.id}
                    type="button"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                    onClick={() => onSelect(coin.id)}
                    className="flex flex-none items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left backdrop-blur-xl transition-colors hover:border-amber-400/40 hover:bg-white/[0.06]"
                  >
                    <Image
                      src={coin.thumb}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full"
                      unoptimized
                    />
                    <div>
                      <p className="max-w-[7rem] truncate text-sm font-medium text-white">
                        {coin.name}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs uppercase text-slate-400">
                          {coin.symbol}
                        </span>
                        {coin.change24h != null && (
                          <span
                            className={cn(
                              "flex items-center text-xs font-medium",
                              up ? "text-emerald-400" : "text-rose-400"
                            )}
                          >
                            <TrendingUp
                              className={cn(
                                "mr-0.5 h-3 w-3",
                                !up && "rotate-180"
                              )}
                            />
                            {formatPercent(coin.change24h)}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
        </div>
      )}
    </section>
  );
}
