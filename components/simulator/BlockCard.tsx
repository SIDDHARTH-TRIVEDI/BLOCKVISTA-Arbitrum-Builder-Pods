"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Hammer,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Hash as HashIcon,
  Lock,
} from "lucide-react";
import type { ChainBlock, MiningState } from "@/hooks/useBlockchain";
import { Button } from "@/components/ui/button";
import { cn, truncateHash } from "@/lib/utils";

interface BlockCardProps {
  block: ChainBlock;
  mining: MiningState | null;
  isMiningGlobal: boolean;
  difficulty: number;
  learningMode?: boolean;
  onMine: (index: number) => void;
  onDataChange: (index: number, data: string) => void;
}

type BlockVisualState = "valid" | "invalid" | "tampered" | "mining";

/** A single mineable block in the simulator chain. */
export function BlockCard({
  block,
  mining,
  isMiningGlobal,
  difficulty,
  learningMode = false,
  onMine,
  onDataChange,
}: BlockCardProps) {
  const isMiningThis = mining?.index === block.index;
  const target = "0".repeat(difficulty);

  // The hash to display: live attempt while mining, otherwise the committed hash.
  const displayHash = isMiningThis && mining ? mining.hash : block.hash;
  const displayNonce = isMiningThis && mining ? mining.nonce : block.nonce;

  // Border / glow reflect the block's state. Tampered = directly edited after mining.
  const state: BlockVisualState = isMiningThis
    ? "mining"
    : block.tampered
      ? "tampered"
      : block.valid
        ? "valid"
        : "invalid";

  // Feature 1 — integrity status comparing the stored vs current hash.
  const integrity: "unmined" | "verified" | "mismatch" =
    block.storedHash === null
      ? "unmined"
      : block.storedHash === block.hash && block.mined
        ? "verified"
        : "mismatch";

  return (
    <motion.div
      layout
      className={cn(
        "relative rounded-2xl border bg-white/[0.03] p-5 backdrop-blur-xl transition-colors duration-500",
        state === "valid" &&
          "border-emerald-500/40 shadow-[0_0_40px_-12px_rgba(16,185,129,0.5)]",
        state === "invalid" &&
          "border-rose-500/40 shadow-[0_0_40px_-12px_rgba(244,63,94,0.45)]",
        // Tampered blocks get a stronger, pulsing red glow.
        state === "tampered" &&
          "border-rose-500/70 ring-2 ring-rose-500/50 shadow-[0_0_55px_-8px_rgba(244,63,94,0.7)] animate-pulse",
        state === "mining" &&
          "border-arbitrum/50 shadow-[0_0_40px_-10px_rgba(40,160,240,0.6)]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sm font-bold text-white ring-1 ring-white/10">
            #{block.index + 1}
          </span>
          <h3 className="text-base font-semibold text-white">
            {block.index === 0 ? "Genesis Block" : `Block ${block.index + 1}`}
          </h3>
        </div>

        <StatusBadge state={state} />
      </div>

      {/* Data input */}
      <label className="mt-4 block">
        <span className="text-xs font-medium text-slate-400">Block Data</span>
        <textarea
          value={block.data}
          onChange={(e) => onDataChange(block.index, e.target.value)}
          rows={2}
          disabled={isMiningGlobal}
          className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-base/60 px-3 py-2 text-sm text-white outline-none transition-colors focus:border-arbitrum/60 disabled:opacity-60"
          placeholder="Enter transaction data…"
        />
      </label>

      {/* Previous hash */}
      <Field label="Previous Hash">
        <code className="block truncate font-mono text-xs text-slate-400">
          {block.previousHash}
        </code>
      </Field>

      {/* Nonce + difficulty */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Field label="Nonce">
          <motion.span
            key={displayNonce}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="font-mono text-sm font-semibold text-white"
          >
            {displayNonce.toLocaleString()}
          </motion.span>
        </Field>
        <Field label="Difficulty">
          <span className="font-mono text-sm text-slate-300">
            hash starts with{" "}
            <span className="font-semibold text-arbitrum">“{target}”</span>
          </span>
        </Field>
      </div>

      {/* Stored hash (captured at mining) */}
      <Field label="Stored Hash (at mining)">
        <div className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 flex-none text-slate-500" />
          <code className="block truncate font-mono text-xs text-slate-400">
            {block.storedHash ? truncateHash(block.storedHash, 14, 12) : "— not mined yet —"}
          </code>
        </div>
      </Field>

      {/* Current hash */}
      <Field label="Current Hash (SHA-256)">
        <div className="flex items-start gap-2">
          <HashIcon
            className={cn(
              "mt-0.5 h-3.5 w-3.5 flex-none",
              state === "valid"
                ? "text-emerald-400"
                : state === "mining"
                  ? "text-arbitrum"
                  : "text-rose-400"
            )}
          />
          <code
            className={cn(
              "block break-all font-mono text-xs leading-relaxed",
              isMiningThis ? "text-arbitrum" : "text-slate-300"
            )}
          >
            <span
              className={cn(
                "font-bold",
                displayHash.startsWith(target)
                  ? "text-emerald-400"
                  : "text-rose-400"
              )}
            >
              {displayHash.slice(0, difficulty) || "…"}
            </span>
            {displayHash.slice(difficulty)}
          </code>
        </div>
      </Field>

      {/* Integrity verification status (feature 1) */}
      {!isMiningThis && integrity !== "unmined" && (
        <div
          className={cn(
            "mt-3 flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold",
            integrity === "verified"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          )}
        >
          {integrity === "verified" ? (
            <>
              <ShieldCheck className="h-4 w-4" />
              Verified · stored hash matches current hash
            </>
          ) : (
            <>
              <ShieldAlert className="h-4 w-4" />
              Hash Mismatch{block.invalidReason ? ` · ${block.invalidReason}` : ""}
            </>
          )}
        </div>
      )}

      {/* Mining progress */}
      {isMiningThis && mining && (
        <p className="mt-3 flex items-center gap-2 text-xs text-arbitrum">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Trying nonces… {mining.attempts.toLocaleString()} attempts
        </p>
      )}

      {/* Action */}
      <Button
        onClick={() => onMine(block.index)}
        disabled={isMiningGlobal}
        className="mt-4 w-full"
        variant={block.valid ? "secondary" : "primary"}
      >
        {isMiningThis ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mining…
          </>
        ) : (
          <>
            <Hammer className="h-4 w-4" />
            {block.valid ? "Re-mine block" : "Mine block"}
          </>
        )}
      </Button>

      {/* Learning Mode explanation beside the action */}
      {learningMode && (
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
          Mining increments the nonce until the generated SHA-256 hash starts
          with “{target}” — that brute-force search is the “work” in
          proof-of-work.
        </p>
      )}
    </motion.div>
  );
}

/** Small labelled read-only field. */
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 rounded-xl border border-white/5 bg-base/40 px-3 py-2">
      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}

/** Coloured status pill reflecting the block state. */
function StatusBadge({ state }: { state: BlockVisualState }) {
  if (state === "mining") {
    return (
      <span className="flex items-center gap-1.5 rounded-full bg-arbitrum/15 px-2.5 py-1 text-xs font-semibold text-arbitrum">
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
        Mining
      </span>
    );
  }
  if (state === "valid") {
    return (
      <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Valid
      </span>
    );
  }
  if (state === "tampered") {
    return (
      <span className="flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-400">
        <ShieldAlert className="h-3.5 w-3.5" />
        Tampered
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-400">
      <ShieldAlert className="h-3.5 w-3.5" />
      Invalid
    </span>
  );
}
