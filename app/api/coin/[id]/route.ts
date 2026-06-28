import { NextResponse } from "next/server";
import { buildCoinDetailUrl, mapCoinDetail } from "@/services/coingecko";

/** Proxy for a single coin's full detail. Cached 30s. */
export const revalidate = 30;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const res = await fetch(buildCoinDetailUrl(id), {
      headers: { accept: "application/json" },
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      const status = res.status === 429 ? 429 : res.status === 404 ? 404 : 502;
      return NextResponse.json(
        {
          error:
            status === 404
              ? "That coin couldn’t be found on CoinGecko."
              : status === 429
                ? "CoinGecko is rate-limited right now. Please try again shortly."
                : `Couldn’t load coin details (status ${res.status}).`,
        },
        { status }
      );
    }

    const data = await res.json();
    return NextResponse.json(mapCoinDetail(data));
  } catch {
    return NextResponse.json(
      { error: "Network error while loading coin details." },
      { status: 502 }
    );
  }
}
