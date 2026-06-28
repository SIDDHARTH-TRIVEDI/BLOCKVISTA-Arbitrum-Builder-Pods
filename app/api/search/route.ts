import { NextResponse } from "next/server";
import { buildSearchUrl, mapSearch } from "@/services/coingecko";

/** Proxy for CoinGecko's /search endpoint (autocomplete). Cached 60s. */
export const revalidate = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.trim() ?? "";

  if (query.length < 1) {
    return NextResponse.json([]);
  }

  try {
    const res = await fetch(buildSearchUrl(query), {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Search failed (status ${res.status}). Please try again.` },
        { status: res.status === 429 ? 429 : 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(mapSearch(data));
  } catch {
    return NextResponse.json(
      { error: "Network error while searching. Please retry." },
      { status: 502 }
    );
  }
}
