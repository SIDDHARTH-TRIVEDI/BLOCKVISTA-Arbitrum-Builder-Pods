"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchCoinPrices } from "@/services/coingecko";
import type { CoinPrice } from "@/types";

interface UseCryptoPricesResult {
  coins: CoinPrice[];
  loading: boolean;
  /** True only during a manual/auto refresh (data already exists). */
  refreshing: boolean;
  error: string | null;
  lastUpdated: Date | null;
  /** Seconds remaining until the next automatic refresh. */
  secondsUntilRefresh: number;
  refresh: () => void;
}

const AUTO_REFRESH_MS = 60_000; // refresh once a minute

/**
 * Loads live crypto prices for the given coin ids, exposing loading,
 * refreshing and error states, a manual refresh, a 60s auto-refresh, and a
 * live countdown until the next refresh.
 *
 * `idsKey` (a comma-joined id list) keeps the effect dependency stable.
 */
export function useCryptoPrices(ids: string[]): UseCryptoPricesResult {
  const idsKey = ids.join(",");

  const [coins, setCoins] = useState<CoinPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(60);

  const mounted = useRef(true);
  const hasData = useRef(false);
  const nextRefreshAt = useRef<number>(0);

  const load = useCallback(async () => {
    if (hasData.current) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const data = await fetchCoinPrices(idsKey ? idsKey.split(",") : undefined);
      if (!mounted.current) return;
      setCoins(data);
      setLastUpdated(new Date());
      hasData.current = true;
    } catch (err) {
      if (!mounted.current) return;
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while fetching prices."
      );
    } finally {
      if (!mounted.current) return;
      setLoading(false);
      setRefreshing(false);
      nextRefreshAt.current = Date.now() + AUTO_REFRESH_MS;
      setSecondsUntilRefresh(60);
    }
  }, [idsKey]);

  // Initial load + auto refresh whenever the id set changes.
  useEffect(() => {
    mounted.current = true;
    hasData.current = false;
    load();
    const id = setInterval(load, AUTO_REFRESH_MS);
    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, [load]);

  // 1s ticker driving the countdown display.
  useEffect(() => {
    const id = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.round((nextRefreshAt.current - Date.now()) / 1000)
      );
      setSecondsUntilRefresh(remaining);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return {
    coins,
    loading,
    refreshing,
    error,
    lastUpdated,
    secondsUntilRefresh,
    refresh: load,
  };
}
