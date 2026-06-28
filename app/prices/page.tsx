import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PriceDashboard } from "@/components/prices/PriceDashboard";
import { LineChart } from "lucide-react";

export const metadata: Metadata = {
  title: "Live Prices",
  description:
    "A live crypto price dashboard powered by the CoinGecko API — track BTC, ETH, ARB, SOL and MATIC with real-time prices, 24h change, market cap and volume.",
};

/**
 * Page 3 — Live Prices.
 * Real-time dashboard fetching market data from the free CoinGecko API.
 */
export default function PricesPage() {
  return (
    <section className="px-6 pt-36 sm:pt-44">
      <div className="container">
        <SectionHeading
          eyebrow="Live Market Data"
          eyebrowIcon={<LineChart className="h-3.5 w-3.5 text-arbitrum" />}
          title={
            <>
              Crypto prices, <span className="text-gradient">in real time</span>
            </>
          }
          description="Live data straight from the CoinGecko public API — no API key required. Green means up over 24h, red means down."
        />

        <div className="mt-14">
          <PriceDashboard />
        </div>

        <p className="mt-12 text-center text-xs text-slate-500">
          Data provided by CoinGecko. Prices are for educational purposes and
          may be delayed or rate-limited on the free API tier.
        </p>
      </div>
    </section>
  );
}
