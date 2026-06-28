"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { GlowCard } from "@/components/shared/GlowCard";
import { Coins, Gauge, ShieldCheck, Code2, Sparkles, Globe2 } from "lucide-react";

const benefits = [
  {
    icon: Coins,
    title: "Dramatically cheaper",
    body: "By sharing L1 costs across a whole batch, fees drop by roughly 95% — turning $30 transactions into cents.",
    glow: "arbitrum" as const,
  },
  {
    icon: Gauge,
    title: "Fast & scalable",
    body: "Transactions confirm on L2 in seconds, with far higher throughput than mainnet can offer on its own.",
    glow: "ethereum" as const,
  },
  {
    icon: ShieldCheck,
    title: "Ethereum-grade security",
    body: "Arbitrum settles to Ethereum and uses fraud proofs, so you inherit L1's security guarantees — no new trust assumptions.",
    glow: "accent" as const,
  },
  {
    icon: Code2,
    title: "Fully EVM-compatible",
    body: "Solidity contracts and tools like MetaMask, Hardhat and Foundry just work. Deploy what you already know.",
    glow: "arbitrum" as const,
  },
  {
    icon: Globe2,
    title: "Thriving ecosystem",
    body: "DeFi, gaming, NFTs and more already run on Arbitrum One and Nova, with billions in value secured.",
    glow: "ethereum" as const,
  },
  {
    icon: Sparkles,
    title: "Better UX for everyone",
    body: "Predictable, low fees make micro-transactions, on-chain games and consumer apps actually viable.",
    glow: "accent" as const,
  },
];

/** Benefits grid — at least three key points, here six, with glow cards. */
export function Benefits() {
  return (
    <section className="section px-6" id="benefits">
      <div className="container">
        <SectionHeading
          eyebrow="Benefits"
          eyebrowIcon={<Sparkles className="h-3.5 w-3.5 text-arbitrum" />}
          title={
            <>
              Why builders choose <span className="text-gradient">Arbitrum</span>
            </>
          }
          description="The real-world payoff of moving to Layer 2 — the headline being cost: the same action that costs dollars on mainnet costs cents on Arbitrum."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.1}>
              <GlowCard glow={b.glow} className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-arbitrum ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {b.body}
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
