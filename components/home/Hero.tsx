"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/shared/Badge";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import { RollupIllustration } from "./RollupIllustration";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";

interface Stat {
  label: string;
  value?: string;
  num?: number;
  prefix?: string;
  suffix?: string;
}

const stats: Stat[] = [
  { label: "Lower fees vs L1", num: 95, prefix: "~", suffix: "%" },
  { label: "Secured by", value: "Ethereum" },
  { label: "Finality", value: "Seconds" },
];

/** Landing hero: headline, value proposition, CTAs, and rollup illustration. */
export function Hero() {
  return (
    <section className="relative px-6 pt-36 sm:pt-44">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge icon={<Sparkles className="h-3.5 w-3.5 text-arbitrum" />}>
              Visualizing the Future of Web3
            </Badge>
          </motion.div>

          {/* Brand wordmark */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-gradient text-2xl font-extrabold uppercase tracking-[0.28em] sm:text-3xl"
          >
            BLOCKVISTA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Ethereum’s power,{" "}
            <span className="text-gradient">without the wait.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl text-lg leading-relaxed text-slate-400"
          >
            Arbitrum is a Layer 2 rollup that batches thousands of transactions
            off-chain and settles them on Ethereum — giving you the same
            security at a fraction of the cost. BLOCKVISTA breaks it all down,
            visually and interactively.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link href="/concepts">
              <Button size="lg">
                Explore the concepts
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/simulator">
              <Button size="lg" variant="secondary">
                <Zap className="h-4 w-4 text-arbitrum" />
                Mine a block
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-4 grid w-full max-w-md grid-cols-3 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md"
              >
                <dd className="text-xl font-bold text-white">
                  {s.num != null ? (
                    <>
                      {s.prefix}
                      <AnimatedNumber
                        value={s.num}
                        format={(n) => Math.round(n).toString()}
                      />
                      {s.suffix}
                    </>
                  ) : (
                    s.value
                  )}
                </dd>
                <dt className="mt-1 text-xs text-slate-400">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <RollupIllustration />
        </motion.div>
      </div>
    </section>
  );
}
