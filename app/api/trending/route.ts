import { NextResponse } from "next/server";
import { buildTrendingUrl, mapTrending } from "@/services/coingecko";

/** Proxy for CoinGecko's /search/trending endpoint. Cached 120s. */
export const revalidate = 120;

export async function GET() {
  try {
    const res = await fetch(buildTrendingUrl(), {
      headers: { accept: "application/json" },
      next: { revalidate: 120 },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          error:
            res.status === 429
              ? "CoinGecko is rate-limited right now. Please try again shortly."
              : `Couldn’t load trending coins (status ${res.status}).`,
        },
        { status: res.status === 429 ? 429 : 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(mapTrending(data));
  } catch {
    return NextResponse.json(
      { error: "Network error while loading trending coins." },
      { status: 502 }
    );
  }
}
