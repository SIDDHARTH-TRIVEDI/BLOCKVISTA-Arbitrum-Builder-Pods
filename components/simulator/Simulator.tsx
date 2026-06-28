"use client";

import { Fragment, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useBlockchain } from "@/hooks/useBlockchain";
import { BlockCard } from "./BlockCard";
import { ChainConnector } from "./ChainConnector";
import { SimulatorStats } from "./SimulatorStats";
import { BlockchainVerifier } from "./BlockchainVerifier";
import { IntegrityPanel } from "./IntegrityPanel";
import { HashInspector } from "./HashInspector";
import {
  FloatingTamperWarning,
  IntegrityExplanationPanel,
} from "./TamperAlert";
import { Button } from "@/components/ui/button";
import {
  Plus,
  RotateCcw,
  Sliders,
  Info,
  ShieldAlert,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Interactive blockchain learning laboratory. */
export function Simulator() {
  const {
    chain,
    mining,
    difficulty,
    setDifficulty,
    setData,
    mine,
    verify,
    stats,
    addBlock,
    reset,
    isMining,
  } = useBlockchain(2);

  const [learningMode, setLearningMode] = useState(false);

  const chainValid = chain.length > 0 && chain.every((b) => b.valid);
  const compromised = chain.some((b) => b.tampered);
  const tamperedIndex = chain.find((b) => b.tampered)?.index ?? null;

  return (
    <div className="space-y-8">
      {/* Control bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Sliders className="h-4 w-4 text-arbitrum" />
          <span className="text-sm font-medium text-slate-300">Difficulty</span>
          <div className="flex gap-1.5">
            {[2, 3, 4].map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                disabled={isMining}
                className={cn(
                  "h-8 w-12 rounded-lg border text-sm font-semibold transition-colors disabled:opacity-50",
                  difficulty === d
                    ? "border-arbitrum/60 bg-arbitrum/15 text-arbitrum"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
                )}
              >
                {"0".repeat(d)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Learning Mode toggle (feature 5) */}
          <button
            onClick={() => setLearningMode((v) => !v)}
            aria-pressed={learningMode}
            className={cn(
              "flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors",
              learningMode
                ? "border-accent/50 bg-accent/15 text-accent"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            )}
          >
            <GraduationCap className="h-4 w-4" />
            Learning Mode
            <span
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[10px]",
                learningMode ? "bg-accent/20" : "bg-white/10"
              )}
            >
              {learningMode ? "ON" : "OFF"}
            </span>
          </button>

          <Button
            onClick={addBlock}
            variant="secondary"
            size="sm"
            disabled={isMining || chain.length >= 5}
          >
            <Plus className="h-4 w-4" />
            Add block
          </Button>
          <Button onClick={reset} variant="ghost" size="sm" disabled={isMining}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      {/* Learning Mode callout */}
      {learningMode && (
        <div className="flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent/[0.06] px-4 py-3 text-sm text-slate-300">
          <GraduationCap className="mt-0.5 h-4 w-4 flex-none text-accent" />
          <span>
            <span className="font-semibold text-white">Difficulty</span> sets how
            many leading zeros a hash needs. Each extra zero makes valid hashes
            roughly 16× rarer, so mining takes far more attempts — this is why
            proof-of-work is expensive to produce but cheap to verify.
          </span>
        </div>
      )}

      {/* Overall chain status */}
      <div
        className={cn(
          "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm transition-colors",
          compromised
            ? "border-rose-500/40 bg-rose-500/10 text-rose-200"
            : chainValid
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/30 bg-rose-500/10 text-rose-200"
        )}
      >
        {compromised ? (
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-none" />
        ) : (
          <Info className="mt-0.5 h-4 w-4 flex-none" />
        )}
        {compromised ? (
          <span>
            <span className="font-semibold">
              ⚠ Blockchain Integrity Compromised.
            </span>{" "}
            Block {(tamperedIndex ?? 0) + 1} was changed after mining, breaking
            the link every following block depends on.
          </span>
        ) : chainValid ? (
          <span>
            The chain is <span className="font-semibold">valid</span>. Try
            editing Block 1’s data and watch every block after it break.
          </span>
        ) : (
          <span>
            The chain is <span className="font-semibold">broken</span>. Mine the
            invalid blocks (top to bottom) to repair it.
          </span>
        )}
      </div>

      {/* The chain */}
      <div className="flex flex-col items-stretch lg:flex-row lg:items-start lg:overflow-x-auto lg:pb-4">
        {chain.map((block, i) => (
          <Fragment key={block.index}>
            <div className="lg:w-[340px] lg:flex-none">
              <BlockCard
                block={block}
                mining={mining}
                isMiningGlobal={isMining}
                difficulty={difficulty}
                learningMode={learningMode}
                onMine={mine}
                onDataChange={setData}
              />
            </div>
            {i < chain.length - 1 && (
              <div className="self-center py-1 lg:self-start lg:py-0 lg:pt-24">
                <ChainConnector intact={block.valid} />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {/* Tamper explanation (feature 3) */}
      <AnimatePresence>
        {compromised && <IntegrityExplanationPanel key="why-invalid" />}
      </AnimatePresence>

      {/* Statistics (feature 6) */}
      <SimulatorStats stats={stats} difficulty={difficulty} chain={chain} />

      {/* Verify entire blockchain (feature 2) */}
      <BlockchainVerifier
        chain={chain}
        verify={verify}
        verificationTimeMs={stats.verificationTimeMs}
        disabled={isMining}
      />

      {/* Per-block integrity verification (feature 1) */}
      <IntegrityPanel chain={chain} difficulty={difficulty} />

      {/* Hash inspector (feature 4) */}
      <HashInspector chain={chain} difficulty={difficulty} />

      {/* Floating compromised warning (feature 3) */}
      <FloatingTamperWarning show={compromised} />
    </div>
  );
}
