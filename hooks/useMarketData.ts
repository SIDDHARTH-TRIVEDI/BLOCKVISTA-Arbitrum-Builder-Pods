"use client";

import { useMemo } from "react";
import {
  fetchChart,
  fetchCoinDetail,
  fetchGlobalMarket,
  fetchTrending,
  searchCoins,
} from "@/services/coingecko";
import type { ChartRange } from "@/types";
import { useAsyncData } from "./useAsyncData";
import { useDebounce } from "./useDebounce";

/** Debounced coin search for the autocomplete. */
export function useCoinSearch(query: string) {
  const debounced = useDebounce(query.trim(), 300);
  const enabled = debounced.length >= 2;
  const fetcher = useMemo(() => () => searchCoins(debounced), [debounced]);
  const state = useAsyncData(fetcher, [debounced], enabled);
  return { ...state, active: enabled };
}

/** Full coin detail, fetched only when a coin id is selected. */
export function useCoinDetail(id: string | null) {
  const fetcher = useMemo(() => () => fetchCoinDetail(id as string), [id]);
  return useAsyncData(fetcher, [id], id !== null);
}

/** Coin price chart for a given range, fetched when a coin is selected. */
export function useCoinChart(id: string | null, range: ChartRange) {
  const fetcher = useMemo(
    () => () => fetchChart(id as string, range),
    [id, range]
  );
  return useAsyncData(fetcher, [id, range], id !== null);
}

/** Trending coins. */
export function useTrending() {
  const fetcher = useMemo(() => () => fetchTrending(), []);
  return useAsyncData(fetcher, []);
}

/** Global market overview (+ Fear & Greed). */
export function useGlobalMarket() {
  const fetcher = useMemo(() => () => fetchGlobalMarket(), []);
  return useAsyncData(fetcher, []);
}
