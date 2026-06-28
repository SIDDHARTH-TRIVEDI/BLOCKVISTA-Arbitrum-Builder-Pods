import { NextResponse } from "next/server";
import {
  buildMarketsUrl,
  mapMarkets,
  TRACKED_COIN_IDS,
} from "@/services/coingecko";
import type { CoinGeckoMarket } from "@/types";

/**
 * Server-side proxy for CoinGecko market data.
 *
 * Caches the upstream response for 30s so that, no matter how often the
 * dashboard refreshes or how many visitors load the page, we hit CoinGecko
 * at most once per id-set every 30 seconds — staying under the free API's
 * rate limits and avoiding browser CORS entirely.
 *
 * Accepts an optional `?ids=a,b,c` query (e.g. for watchlist coins);
 * defaults to the tracked coin set.
 */
export const revalidate = 30;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const idsParam = searchParams.get("ids");
  const ids = idsParam
    ? idsParam.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 50)
    : [...TRACKED_COIN_IDS];

  if (ids.length === 0) {
    return NextResponse.json([]);
  }

  try {
    const res = await fetch(buildMarketsUrl(ids), {
      headers: { accept: "application/json" },
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      const isRateLimited = res.status === 429;
      return NextResponse.json(
        {
          error: isRateLimited
            ? "CoinGecko’s free API is rate-limited right now. Please wait a few seconds and refresh."
            : `Couldn’t reach CoinGecko (status ${res.status}). Please try again shortly.`,
        },
        { status: isRateLimited ? 429 : 502 }
      );
    }

    const data = (await res.json()) as CoinGeckoMarket[];

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { error: "CoinGecko returned unexpected data. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(mapMarkets(data));
  } catch {
    return NextResponse.json(
      {
        error:
          "Network error while reaching CoinGecko. Check your connection and retry.",
      },
      { status: 502 }
    );
  }
}
