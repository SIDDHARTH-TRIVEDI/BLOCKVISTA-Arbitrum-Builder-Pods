"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { GlowCard } from "@/components/shared/GlowCard";
import { AlertTriangle, Gauge, Coins, Users } from "lucide-react";

const problems = [
  {
    icon: Gauge,
    title: "Limited throughput",
    body: "Ethereum mainnet processes only ~15–30 transactions per second. During busy periods, the network simply can't keep up with demand.",
  },
  {
    icon: Coins,
    title: "Expensive gas fees",
    body: "When blockspace is scarce, users bid against each other. A simple swap could cost $20–$100+ in gas during peak congestion.",
  },
  {
    icon: Users,
    title: "Poor user experience",
    body: "Slow confirmations and unpredictable fees make everyday apps — games, payments, social — impractical to build on L1 alone.",
  },
];

/** "Why Ethereum needed Layer 2" — frames the scaling problem. */
export function ProblemSection() {
  return (
    <section className="section px-6" id="why-l2">
      <div className="container">
        <SectionHeading
          eyebrow="The Scaling Problem"
          eyebrowIcon={<AlertTriangle className="h-3.5 w-3.5 text-accent" />}
          title={
            <>
              Why Ethereum <span className="text-gradient">needed</span> Layer 2
            </>
          }
          description="Ethereum is secure and decentralized — but that security comes at the cost of speed and price. As adoption grew, mainnet hit a wall."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <GlowCard glow="accent" className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/30 transition-transform duration-300 group-hover:scale-110">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {p.body}
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center text-slate-300 backdrop-blur-md">
            The fix isn’t to make Ethereum less secure — it’s to move the heavy
            lifting to a faster layer{" "}
            <span className="font-semibold text-white">on top of</span> Ethereum,
            while still inheriting its security. That layer is{" "}
            <span className="text-gradient font-semibold">Arbitrum.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
