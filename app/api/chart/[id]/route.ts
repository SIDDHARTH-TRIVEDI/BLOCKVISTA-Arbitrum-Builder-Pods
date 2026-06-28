import { NextResponse } from "next/server";
import { buildChartUrl, mapChart } from "@/services/coingecko";
import type { ChartRange } from "@/types";

/** Proxy for a coin's market_chart series. Cached 60s. */
export const revalidate = 60;

const VALID_RANGES: ChartRange[] = [
  "1H",
  "24H",
  "7D",
  "30D",
  "90D",
  "1Y",
  "MAX",
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const rangeParam = (searchParams.get("range") ?? "7D") as ChartRange;
  const range = VALID_RANGES.includes(rangeParam) ? rangeParam : "7D";

  try {
    const res = await fetch(buildChartUrl(id, range), {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          error:
            res.status === 429
              ? "CoinGecko is rate-limited right now. Please try again shortly."
              : `Couldn’t load chart data (status ${res.status}).`,
        },
        { status: res.status === 429 ? 429 : 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(mapChart(data, range));
  } catch {
    return NextResponse.json(
      { error: "Network error while loading chart data." },
      { status: 502 }
    );
  }
}
