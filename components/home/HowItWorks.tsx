"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { motion } from "framer-motion";
import { Layers, Boxes, FileCheck2, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Boxes,
    title: "Execute off-chain",
    body: "You send a transaction to Arbitrum. It's executed instantly on the L2 — cheap and fast — without touching mainnet yet.",
  },
  {
    icon: Layers,
    title: "Batch & compress",
    body: "Arbitrum bundles thousands of these transactions together and compresses them into a single batch to minimise L1 data costs.",
  },
  {
    icon: FileCheck2,
    title: "Post to Ethereum",
    body: "The compressed batch is posted to Ethereum L1 as calldata, recording the new state for everyone to verify.",
  },
  {
    icon: ShieldCheck,
    title: "Secure with proofs",
    body: "Arbitrum uses optimistic rollups: results are assumed valid, but anyone can submit a fraud proof to challenge bad data — keeping it honest.",
  },
];

/** Animated vertical timeline explaining how an Arbitrum rollup works. */
export function HowItWorks() {
  return (
    <section className="section px-6" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How Arbitrum Works"
          eyebrowIcon={<Layers className="h-3.5 w-3.5 text-arbitrum" />}
          title={
            <>
              Four steps from <span className="text-gradient">tap</span> to{" "}
              <span className="text-gradient">trustless</span>
            </>
          }
          description="An optimistic rollup in plain English. Each step moves work off Ethereum while keeping Ethereum as the final source of truth."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Animated vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-arbitrum via-ethereum to-accent sm:left-8"
          />

          <ul className="space-y-8">
            {steps.map((step, i) => (
              <Reveal key={step.title} direction="left" delay={i * 0.1}>
                <li className="relative flex gap-5 sm:gap-7">
                  {/* Node */}
                  <div className="relative z-10 flex h-12 w-12 flex-none items-center justify-center rounded-xl border border-white/10 bg-base text-arbitrum shadow-glow sm:h-16 sm:w-16">
                    <step.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-arbitrum to-accent text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
