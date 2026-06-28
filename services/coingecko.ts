import type {
  ChartPoint,
  ChartRange,
  CoinDetail,
  CoinGeckoMarket,
  CoinPrice,
  GlobalMarket,
  SearchCoin,
  TrendingCoin,
} from "@/types";

/**
 * CoinGecko service layer.
 *
 * The browser never calls CoinGecko directly — it calls our own same-origin
 * `/api/*` route handlers, which proxy CoinGecko server-side with caching.
 * This avoids browser CORS issues and dramatically reduces 429 rate-limit
 * errors on the free API.
 *
 * This file is split into:
 *  - URL builders + mappers  → used server-side inside the route handlers
 *  - client fetchers         → used in the browser, hit our own /api routes
 */

const BASE_URL = "https://api.coingecko.com/api/v3";

// Default coins shown on the dashboard grid. ARB is highlighted given the theme.
// Note: MATIC migrated to POL, so we use the live "polygon-ecosystem-token" id.
export const TRACKED_COIN_IDS = [
  "bitcoin",
  "ethereum",
  "arbitrum",
  "solana",
  "polygon-ecosystem-token",
] as const;

/* ----------------------------- markets ----------------------------- */

/** Build the upstream CoinGecko /coins/markets URL for the given ids. */
export function buildMarketsUrl(ids: string[]): string {
  const params = new URLSearchParams({
    vs_currency: "usd",
    ids: ids.join(","),
    order: "market_cap_desc",
    price_change_percentage: "24h",
    sparkline: "false",
  });
  return `${BASE_URL}/coins/markets?${params.toString()}`;
}

/** Map CoinGecko's raw market rows to our trimmed CoinPrice shape. */
export function mapMarkets(data: CoinGeckoMarket[]): CoinPrice[] {
  return data.map((c) => ({
    id: c.id,
    symbol: c.symbol.toUpperCase(),
    name: c.name,
    image: c.image,
    price: c.current_price ?? 0,
    change24h: c.price_change_percentage_24h ?? 0,
    marketCap: c.market_cap ?? 0,
    volume24h: c.total_volume ?? 0,
  }));
}

/* ------------------------------ search ----------------------------- */

export function buildSearchUrl(query: string): string {
  return `${BASE_URL}/search?query=${encodeURIComponent(query)}`;
}

interface RawSearchCoin {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  market_cap_rank: number | null;
}

export function mapSearch(data: { coins?: RawSearchCoin[] }): SearchCoin[] {
  return (data.coins ?? []).slice(0, 12).map((c) => ({
    id: c.id,
    name: c.name,
    symbol: c.symbol.toUpperCase(),
    thumb: c.thumb,
    rank: c.market_cap_rank ?? null,
  }));
}

/* --------------------------- coin detail --------------------------- */

export function buildCoinDetailUrl(id: string): string {
  const params = new URLSearchParams({
    localization: "false",
    tickers: "false",
    market_data: "true",
    community_data: "false",
    developer_data: "false",
    sparkline: "false",
  });
  return `${BASE_URL}/coins/${encodeURIComponent(id)}?${params.toString()}`;
}

interface RawCoinDetail {
  id: string;
  symbol: string;
  name: string;
  market_cap_rank: number | null;
  image: { large?: string; small?: string; thumb?: string };
  description: { en?: string };
  links: { homepage?: string[] };
  market_data: {
    current_price: { usd?: number };
    price_change_percentage_24h: number | null;
    price_change_percentage_7d: number | null;
    market_cap: { usd?: number };
    total_volume: { usd?: number };
    circulating_supply: number | null;
    ath: { usd?: number };
    ath_change_percentage: { usd?: number };
    atl: { usd?: number };
    atl_change_percentage: { usd?: number };
  };
}

/** Strip CoinGecko's HTML description down to a clean, trimmed sentence-set. */
function cleanDescription(html: string | undefined): string {
  if (!html) return "No description available for this asset.";
  const text = html
    .replace(/<[^>]*>/g, "") // remove tags
    .replace(/\r?\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "No description available for this asset.";
  return text.length > 420 ? `${text.slice(0, 420).trim()}…` : text;
}

export function mapCoinDetail(d: RawCoinDetail): CoinDetail {
  const md = d.market_data;
  const homepage = d.links.homepage?.find((u) => u && u.length > 0) ?? null;
  return {
    id: d.id,
    symbol: d.symbol.toUpperCase(),
    name: d.name,
    image: d.image.large ?? d.image.small ?? d.image.thumb ?? "",
    rank: d.market_cap_rank ?? null,
    price: md.current_price.usd ?? 0,
    change24h: md.price_change_percentage_24h ?? 0,
    change7d: md.price_change_percentage_7d ?? 0,
    marketCap: md.market_cap.usd ?? 0,
    volume24h: md.total_volume.usd ?? 0,
    circulatingSupply: md.circulating_supply ?? 0,
    ath: md.ath.usd ?? 0,
    athChange: md.ath_change_percentage.usd ?? 0,
    atl: md.atl.usd ?? 0,
    atlChange: md.atl_change_percentage.usd ?? 0,
    description: cleanDescription(d.description.en),
    homepage,
  };
}

/* ------------------------------ charts ----------------------------- */

/** Map a UI range to CoinGecko's `days` param. 1H reuses the 1-day series. */
export function rangeToDays(range: ChartRange): string {
  switch (range) {
    case "1H":
    case "24H":
      return "1";
    case "7D":
      return "7";
    case "30D":
      return "30";
    case "90D":
      return "90";
    case "1Y":
      return "365";
    case "MAX":
      return "max";
  }
}

export function buildChartUrl(id: string, range: ChartRange): string {
  const params = new URLSearchParams({
    vs_currency: "usd",
    days: rangeToDays(range),
  });
  return `${BASE_URL}/coins/${encodeURIComponent(id)}/market_chart?${params.toString()}`;
}

/** Extract + (for 1H) slice the price series from a market_chart response. */
export function mapChart(
  data: { prices?: ChartPoint[] },
  range: ChartRange
): ChartPoint[] {
  let prices = data.prices ?? [];
  if (range === "1H" && prices.length > 0) {
    const cutoff = prices[prices.length - 1][0] - 60 * 60 * 1000;
    const sliced = prices.filter((p) => p[0] >= cutoff);
    if (sliced.length > 1) prices = sliced;
  }
  return prices;
}

/* ----------------------------- trending ---------------------------- */

export function buildTrendingUrl(): string {
  return `${BASE_URL}/search/trending`;
}

interface RawTrending {
  coins?: {
    item: {
      id: string;
      name: string;
      symbol: string;
      thumb: string;
      market_cap_rank: number | null;
      data?: { price_change_percentage_24h?: { usd?: number } };
    };
  }[];
}

export function mapTrending(data: RawTrending): TrendingCoin[] {
  return (data.coins ?? []).slice(0, 7).map(({ item }) => ({
    id: item.id,
    name: item.name,
    symbol: item.symbol.toUpperCase(),
    thumb: item.thumb,
    rank: item.market_cap_rank ?? null,
    change24h: item.data?.price_change_percentage_24h?.usd ?? null,
  }));
}

/* ------------------------------ global ----------------------------- */

export function buildGlobalUrl(): string {
  return `${BASE_URL}/global`;
}

interface RawGlobal {
  data: {
    active_cryptocurrencies: number;
    markets: number;
    total_market_cap: { usd?: number };
    total_volume: { usd?: number };
    market_cap_percentage: { btc?: number };
    market_cap_change_percentage_24h_usd: number;
  };
}

export function mapGlobal(
  raw: RawGlobal,
  fearGreed: GlobalMarket["fearGreed"]
): GlobalMarket {
  const d = raw.data;
  return {
    totalMarketCap: d.total_market_cap.usd ?? 0,
    totalVolume: d.total_volume.usd ?? 0,
    btcDominance: d.market_cap_percentage.btc ?? 0,
    activeCryptos: d.active_cryptocurrencies ?? 0,
    markets: d.markets ?? 0,
    marketCapChange24h: d.market_cap_change_percentage_24h_usd ?? 0,
    fearGreed,
  };
}

export const FEAR_GREED_URL = "https://api.alternative.me/fng/?limit=1";

/* ----------------------------------------------------------------- *
 *  Client fetchers — run in the browser, call our own /api routes    *
 * ----------------------------------------------------------------- */

/** Shared helper: GET our API route, throwing a friendly error on failure. */
async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    let message = "Something went wrong. Please try again in a moment.";
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) message = body.error;
    } catch {
      /* non-JSON response — keep default message */
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

/** Live prices for the given coin ids (defaults to the tracked set). */
export async function fetchCoinPrices(ids?: string[]): Promise<CoinPrice[]> {
  const query = ids && ids.length > 0 ? `?ids=${ids.join(",")}` : "";
  return getJson<CoinPrice[]>(`/api/prices${query}`);
}

export async function searchCoins(query: string): Promise<SearchCoin[]> {
  return getJson<SearchCoin[]>(`/api/search?query=${encodeURIComponent(query)}`);
}

export async function fetchCoinDetail(id: string): Promise<CoinDetail> {
  return getJson<CoinDetail>(`/api/coin/${encodeURIComponent(id)}`);
}

export async function fetchChart(
  id: string,
  range: ChartRange
): Promise<ChartPoint[]> {
  return getJson<ChartPoint[]>(
    `/api/chart/${encodeURIComponent(id)}?range=${range}`
  );
}

export async function fetchTrending(): Promise<TrendingCoin[]> {
  return getJson<TrendingCoin[]>("/api/trending");
}

export async function fetchGlobalMarket(): Promise<GlobalMarket> {
  return getJson<GlobalMarket>("/api/market");
}
