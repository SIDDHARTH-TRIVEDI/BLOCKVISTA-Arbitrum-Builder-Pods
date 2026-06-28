"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCoinSearch } from "@/hooks/useMarketData";
import { cn } from "@/lib/utils";

/** Search any CoinGecko coin with debounced autocomplete suggestions. */
export function SearchBar({ onSelect }: { onSelect: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const { data, loading, active, error } = useCoinSearch(query);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = data ?? [];

  // Close on outside click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => setHighlight(0), [data]);

  const choose = (id: string) => {
    onSelect(id);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const coin = results[highlight];
      if (coin) choose(coin.id);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search any cryptocurrency… (e.g. Cardano, DOGE, Chainlink)"
          aria-label="Search cryptocurrencies"
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-11 pr-11 text-sm text-white outline-none backdrop-blur-xl transition-colors placeholder:text-slate-500 focus:border-arbitrum/60"
        />
        {loading && active ? (
          <Loader2 className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-arbitrum" />
        ) : query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <AnimatePresence>
        {open && active && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute z-30 mt-2 max-h-80 w-full overflow-y-auto rounded-2xl border border-white/10 bg-base/95 p-1.5 shadow-card backdrop-blur-xl"
          >
            {error ? (
              <p className="px-3 py-4 text-sm text-rose-300">{error}</p>
            ) : loading ? (
              <p className="px-3 py-4 text-sm text-slate-400">Searching…</p>
            ) : results.length === 0 ? (
              <p className="px-3 py-4 text-sm text-slate-400">
                No coins found for “{query}”.
              </p>
            ) : (
              results.map((coin, i) => (
                <button
                  key={coin.id}
                  type="button"
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => choose(coin.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    i === highlight ? "bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  <Image
                    src={coin.thumb}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-full"
                    unoptimized
                  />
                  <span className="flex-1 truncate text-sm text-white">
                    {coin.name}
                  </span>
                  <span className="text-xs uppercase text-slate-400">
                    {coin.symbol}
                  </span>
                  {coin.rank != null && (
                    <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">
                      #{coin.rank}
                    </span>
                  )}
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
