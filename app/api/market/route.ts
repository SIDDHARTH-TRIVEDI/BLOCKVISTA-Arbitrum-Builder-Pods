import { NextResponse } from "next/server";
import {
  buildGlobalUrl,
  FEAR_GREED_URL,
  mapGlobal,
} from "@/services/coingecko";
import type { FearGreed } from "@/types";

/** Proxy for global market stats + optional Fear & Greed index. Cached 60s. */
export const revalidate = 60;

/** Fetch Fear & Greed from alternative.me; returns null if unavailable. */
async function fetchFearGreed(): Promise<FearGreed | null> {
  try {
    const res = await fetch(FEAR_GREED_URL, {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { value: string; value_classification: string }[];
    };
    const entry = json.data?.[0];
    if (!entry) return null;
    return {
      value: Number(entry.value),
      label: entry.value_classification,
    };
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    // Fear & Greed is best-effort, so run it alongside the required global call.
    const [globalRes, fearGreed] = await Promise.all([
      fetch(buildGlobalUrl(), {
        headers: { accept: "application/json" },
        next: { revalidate: 60 },
      }),
      fetchFearGreed(),
    ]);

    if (!globalRes.ok) {
      return NextResponse.json(
        {
          error:
            globalRes.status === 429
              ? "CoinGecko is rate-limited right now. Please try again shortly."
              : `Couldn’t load market overview (status ${globalRes.status}).`,
        },
        { status: globalRes.status === 429 ? 429 : 502 }
      );
    }

    const data = await globalRes.json();
    return NextResponse.json(mapGlobal(data, fearGreed));
  } catch {
    return NextResponse.json(
      { error: "Network error while loading the market overview." },
      { status: 502 }
    );
  }
}
