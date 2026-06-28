/** Shared application types. */

/** A single coin row as displayed on the Live Prices dashboard. */
export interface CoinPrice {
  id: string;
  symbol: string;
  name: string;
  image: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
}

/** Raw shape returned by the CoinGecko /coins/markets endpoint (subset). */
export interface CoinGeckoMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  // These can be null for migrated/illiquid tokens, so we treat them as nullable.
  current_price: number | null;
  price_change_percentage_24h: number | null;
  market_cap: number | null;
  total_volume: number | null;
}

/** A mined (or unmined) block in the simulator chain. */
export interface BlockState {
  index: number;
  data: string;
  nonce: number;
  previousHash: string;
  hash: string;
  mined: boolean;
}

/* ------------------------------------------------------------------ *
 *  Market terminal types (search, detail, charts, trending, global)  *
 * ------------------------------------------------------------------ */

/** A coin returned by the search autocomplete. */
export interface SearchCoin {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  rank: number | null;
}

/** Full detail for a coin, shown in the coin drawer. */
export interface CoinDetail {
  id: string;
  symbol: string;
  name: string;
  image: string;
  rank: number | null;
  price: number;
  change24h: number;
  change7d: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  ath: number;
  athChange: number;
  atl: number;
  atlChange: number;
  description: string;
  homepage: string | null;
}

/** Selectable chart time ranges. */
export type ChartRange = "1H" | "24H" | "7D" | "30D" | "90D" | "1Y" | "MAX";

/** A single [timestampMs, price] chart point. */
export type ChartPoint = [number, number];

/** A trending coin from CoinGecko's /search/trending endpoint. */
export interface TrendingCoin {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  rank: number | null;
  change24h: number | null;
}

/** Optional Fear & Greed index reading (alternative.me). */
export interface FearGreed {
  value: number;
  label: string;
}

/** Aggregated global market stats for the market-overview row. */
export interface GlobalMarket {
  totalMarketCap: number;
  totalVolume: number;
  btcDominance: number;
  activeCryptos: number;
  markets: number;
  marketCapChange24h: number;
  fearGreed: FearGreed | null;
}
