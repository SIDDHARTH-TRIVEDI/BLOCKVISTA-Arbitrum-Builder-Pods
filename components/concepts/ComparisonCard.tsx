"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Concept, type ConceptSide } from "./concepts-data";

/** One side (column) of a comparison. */
function Side({ side }: { side: ConceptSide }) {
  const Icon = side.icon;
  return (
    <div className="flex-1 p-6">
      <div className="flex items-center gap-3">
        {/* Icon takes its color from the side's accentColor (via currentColor) */}
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10",
            side.accentColor
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          {/* Heading uses the SAME accentColor class as the icon above */}
          <h4 className={cn("text-base font-bold", side.accentColor)}>
            {side.label}
          </h4>
          <p className="text-xs text-slate-400">{side.tagline}</p>
        </div>
      </div>

      <ul className="mt-5 space-y-3">
        {side.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm">
            <Check
              className={cn("mt-0.5 h-4 w-4 flex-none", side.accentColor)}
              strokeWidth={2.5}
            />
            <span className="text-slate-300">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Expandable, animated side-by-side comparison card for a single concept.
 * Hover lifts the card; clicking the footer reveals a "deep dive" takeaway.
 */
export function ComparisonCard({ concept }: { concept: Concept }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-card"
    >
      {/* Title bar */}
      <div className="border-b border-white/10 px-6 py-5">
        <h3 className="text-xl font-bold text-white">{concept.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{concept.summary}</p>
      </div>

      {/* Two sides */}
      <div className="relative grid sm:grid-cols-2">
        <Side side={concept.left} />

        {/* Center "VS" divider */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-base text-xs font-bold text-white shadow-glow">
            VS
          </span>
        </div>
        <div className="hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent sm:absolute sm:left-1/2 sm:top-0 sm:block sm:h-full" />

        <div className="border-t border-white/10 sm:border-l sm:border-t-0">
          <Side side={concept.right} />
        </div>
      </div>

      {/* Expandable deep dive */}
      <div className="border-t border-white/10">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-6 py-4 text-sm font-medium text-slate-300 transition-colors hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-arbitrum" />
            {open ? "Hide the key takeaway" : "Show the key takeaway"}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              open && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="border-t border-white/5 bg-white/[0.02] px-6 py-5 text-sm leading-relaxed text-slate-300">
                {concept.takeaway}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
