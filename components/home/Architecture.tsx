"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { motion } from "framer-motion";
import { Network } from "lucide-react";

const layers = [
  {
    tag: "Layer 2",
    name: "Arbitrum",
    desc: "Executes & batches transactions",
    className: "from-arbitrum/30 to-arbitrum/5 border-arbitrum/40",
    dot: "bg-arbitrum",
  },
  {
    tag: "Bridge",
    name: "Rollup contracts",
    desc: "Post batches + fraud proofs to L1",
    className: "from-ethereum/30 to-ethereum/5 border-ethereum/40",
    dot: "bg-ethereum",
  },
  {
    tag: "Layer 1",
    name: "Ethereum",
    desc: "Settlement, data availability & security",
    className: "from-accent/30 to-accent/5 border-accent/40",
    dot: "bg-accent",
  },
];

/** Stacked L2 → bridge → L1 architecture illustration. */
export function Architecture() {
  return (
    <section className="section px-6" id="architecture">
      <div className="container">
        <SectionHeading
          eyebrow="Architecture"
          eyebrowIcon={<Network className="h-3.5 w-3.5 text-ethereum" />}
          title={
            <>
              The <span className="text-gradient">layered</span> stack
            </>
          }
          description="Arbitrum sits on top of Ethereum. Work happens fast on L2, but the truth always settles down to L1."
        />

        <div className="mx-auto mt-14 max-w-2xl space-y-4">
          {layers.map((layer, i) => (
            <div key={layer.name}>
              <Reveal delay={i * 0.12}>
                <div
                  className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border bg-gradient-to-r ${layer.className} p-5 backdrop-blur-md`}
                >
                  <span
                    className={`flex h-3 w-3 flex-none rounded-full ${layer.dot} shadow-glow`}
                  />
                  <div className="flex flex-1 flex-wrap items-baseline justify-between gap-1">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {layer.tag}
                      </p>
                      <p className="text-lg font-bold text-white">
                        {layer.name}
                      </p>
                    </div>
                    <p className="text-sm text-slate-300">{layer.desc}</p>
                  </div>
                </div>
              </Reveal>

              {/* Animated connector arrow between layers */}
              {i < layers.length - 1 && (
                <div className="flex justify-center py-1">
                  <motion.div
                    initial={{ opacity: 0.3 }}
                    whileInView={{ opacity: [0.3, 1, 0.3] }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="h-6 w-px bg-gradient-to-b from-white/40 to-transparent"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
