"use client";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Boxes } from "lucide-react";
import Link from "next/link";

/** Closing call-to-action that funnels users into the interactive pages. */
export function CTA() {
  return (
    <section className="section px-6">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-arbitrum/15 via-ethereum/10 to-accent/15 p-10 text-center backdrop-blur-xl sm:p-16">
            {/* Glow accents */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-arbitrum/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/30 blur-3xl" />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-arbitrum shadow-glow">
                <Boxes className="h-7 w-7" />
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Stop reading. Start{" "}
                <span className="text-gradient">building intuition.</span>
              </h2>
              <p className="max-w-xl text-slate-300">
                The fastest way to understand blockchains is to mine one
                yourself. Change a block, watch the chain break, and feel
                immutability in action.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/simulator">
                  <Button size="lg">
                    Open the Block Simulator
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/prices">
                  <Button size="lg" variant="secondary">
                    View live prices
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
