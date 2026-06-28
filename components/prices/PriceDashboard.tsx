"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Clock, RefreshCw, Star } from "lucide-react";
import { useCryptoPrices } from "@/hooks/useCryptoPrices";
import { useWatchlist } from "@/hooks/useWatchlist";
import { TRACKED_COIN_IDS } from "@/services/coingecko";
import { cn } from "@/lib/utils";
import { PriceCard } from "./PriceCard";
import { PriceCardSkeleton } from "./PriceCardSkeleton";
import { SearchBar } from "./SearchBar";
import { MarketOverview } from "./MarketOverview";
import { TrendingSection } from "./TrendingSection";
import { CoinDrawer } from "./CoinDrawer";

/** "x seconds ago" label for the last successful update. */
function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  return `${Math.floor(seconds / 60)}m ago`;
}

/** Full market-terminal dashboard: overview, search, trending, grid + drawer. */
export function PriceDashboard() {
  const watchlist = useWatchlist();
  const [filter, setFilter] = useState<"all" | "watchlist">("all");
  const [selected, setSelected] = useState<string | null>(null);

  // Grid shows the tracked set plus any favourited coins (deduped).
  const ids = useMemo(() => {
    return Array.from(new Set([...TRACKED_COIN_IDS, ...watchlist.ids]));
  }, [watchlist.ids]);

  const {
    coins,
    loading,
    refreshing,
    error,
    lastUpdated,
    secondsUntilRefresh,
    refresh,
  } = useCryptoPrices(ids);

  const displayed =
    filter === "watchlist"
      ? coins.filter((c) => watchlist.isFavorite(c.id))
      : coins;

  return (
    <div className="space-y-10">
      {/* Market overview */}
      <MarketOverview />

      {/* Search */}
      <SearchBar onSelect={setSelected} />

      {/* Trending */}
      <TrendingSection onSelect={setSelected} />

      {/* Toolbar */}
      <div>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Clock className="h-4 w-4" />
            {lastUpdated ? (
              <span>
                Updated{" "}
                <span className="font-medium text-slate-200">
                  {timeAgo(lastUpdated)}
                </span>{" "}
                · next refresh in{" "}
                <span className="font-mono font-medium text-arbitrum">
                  {secondsUntilRefresh}s
                </span>
              </span>
            ) : (
              <span>Fetching live market data…</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Watchlist filter */}
            <div className="flex rounded-xl border border-white/10 bg-white/5 p-0.5">
              {(["all", "watchlist"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors",
                    filter === f
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {f === "watchlist" && <Star className="h-3.5 w-3.5" />}
                  {f}
                  {f === "watchlist" && watchlist.ids.length > 0 && (
                    <span className="text-amber-400">
                      {watchlist.ids.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={refresh}
              disabled={loading || refreshing}
              aria-label="Refresh prices"
              className="flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-arbitrum/50 hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
              {refreshing ? "Refreshing…" : "Refresh"}
            </button>
          </div>
        </div>

        {/* Error banner (stale data may still show beneath) */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-none text-rose-400" />
            <div>
              <p className="font-semibold text-rose-100">
                Couldn’t load live prices
              </p>
              <p className="mt-0.5 text-rose-200/80">{error}</p>
              <button
                onClick={refresh}
                className="mt-2 font-semibold text-rose-100 underline underline-offset-2 hover:text-white"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Cards grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? ids.map((id) => <PriceCardSkeleton key={id} />)
            : displayed.map((coin, i) => (
                <PriceCard
                  key={coin.id}
                  coin={coin}
                  index={i}
                  isFavorite={watchlist.isFavorite(coin.id)}
                  onToggleFavorite={watchlist.toggle}
                  onSelect={setSelected}
                />
              ))}
        </div>

        {/* Empty states */}
        {!loading &&
          !error &&
          filter === "watchlist" &&
          displayed.length === 0 && (
            <p className="mt-10 text-center text-sm text-slate-400">
              Your watchlist is empty. Tap the{" "}
              <Star className="inline h-3.5 w-3.5 text-amber-400" /> on any coin
              to add it.
            </p>
          )}
        {!loading && !error && filter === "all" && coins.length === 0 && (
          <p className="mt-10 text-center text-slate-400">
            No price data available right now. Please refresh.
          </p>
        )}
      </div>

      {/* Coin detail drawer */}
      <CoinDrawer
        coinId={selected}
        onClose={() => setSelected(null)}
        isFavorite={watchlist.isFavorite}
        onToggleFavorite={watchlist.toggle}
      />
    </div>
  );
}
