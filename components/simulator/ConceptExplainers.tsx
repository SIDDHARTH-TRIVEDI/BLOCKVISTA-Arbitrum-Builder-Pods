"use client";

import { Reveal } from "@/components/shared/Reveal";
import { GlowCard } from "@/components/shared/GlowCard";
import { Hash, Dices, Cpu, Lock } from "lucide-react";

const items = [
  {
    icon: Hash,
    title: "Hash",
    glow: "arbitrum" as const,
    body: "A SHA-256 hash is a unique digital fingerprint of the block's contents. Change a single character and the entire hash changes unpredictably.",
  },
  {
    icon: Dices,
    title: "Nonce",
    glow: "ethereum" as const,
    body: "A 'number used once' that miners keep changing. It's the only knob they can turn to search for a hash that meets the difficulty target.",
  },
  {
    icon: Cpu,
    title: "Proof of Work",
    glow: "accent" as const,
    body: "Mining means brute-forcing nonces until the hash starts with enough zeros. It's costly to do but trivial to verify — that asymmetry secures the chain.",
  },
  {
    icon: Lock,
    title: "Immutability",
    glow: "arbitrum" as const,
    body: "Each block embeds the previous block's hash. Tampering with an old block breaks every block after it, so history effectively can't be rewritten.",
  },
];

/** Four concept cards explaining the mechanics behind the simulator. */
export function ConceptExplainers() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 4) * 0.08}>
          <GlowCard glow={item.glow} className="h-full">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-arbitrum ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {item.body}
            </p>
          </GlowCard>
        </Reveal>
      ))}
    </div>
  );
}
