"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  Unlink,
  RefreshCw,
  Fingerprint,
} from "lucide-react";
import type { BlockStatus, ChainBlock } from "@/hooks/useBlockchain";
import { cn, truncateHash } from "@/lib/utils";

const BADGES: Record<
  BlockStatus,
  { label: string; emoji: string; classes: string; icon: typeof ShieldCheck }
> = {
  verified: {
    label: "VERIFIED",
    emoji: "🟢",
    classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    icon: ShieldCheck,
  },
  mismatch: {
    label: "HASH MISMATCH",
    emoji: "🔴",
    classes: "border-rose-500/40 bg-rose-500/10 text-rose-300",
    icon: ShieldAlert,
  },
  broken: {
    label: "CHAIN BROKEN",
    emoji: "⚠",
    classes: "border-orange-500/40 bg-orange-500/10 text-orange-300",
    icon: Unlink,
  },
  reverify: {
    label: "REVERIFY REQUIRED",
    emoji: "🟡",
    classes: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    icon: RefreshCw,
  },
};

/** Animated verification badge. */
function StatusBadge({ status }: { status: BlockStatus }) {
  const b = BADGES[status];
  const Icon = b.icon;
  return (
    <motion.span
      key={status}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={
        status === "verified"
          ? { scale: [1, 1.05, 1], opacity: 1 }
          : { scale: 1, opacity: 1 }
      }
      transition={
        status === "verified"
          ? { duration: 2, repeat: Infinity }
          : { duration: 0.3 }
      }
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-wide",
        b.classes
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {b.emoji} {b.label}
    </motion.span>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-[11px] uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <span className="min-w-0 text-right">{children}</span>
    </div>
  );
}

function Hash({ value }: { value: string | null }) {
  return (
    <code className="block truncate font-mono text-xs text-slate-300">
      {value ? truncateHash(value, 12, 10) : "—"}
    </code>
  );
}

/** Explanation shown beneath a block depending on its status. */
function Explanation({ block }: { block: ChainBlock }) {
  if (block.status === "verified") return null;
  let text = "";
  if (block.status === "mismatch") {
    text =
      "The current block data no longer matches the original cryptographic hash. This indicates the block has been modified.";
  } else if (block.status === "broken") {
    text =
      "The previous block changed, so this block’s stored previous-hash no longer matches the actual hash before it — the chain link is broken.";
  } else {
    text =
      "This block has no verified hash yet (or no longer meets the difficulty). Mine it to lock in a valid hash.";
  }
  return (
    <p className="mt-3 rounded-lg border border-white/5 bg-base/40 px-3 py-2 text-xs leading-relaxed text-slate-400">
      {text}
    </p>
  );
}

/** Per-block integrity verification panel (feature 1). */
export function IntegrityPanel({
  chain,
  difficulty,
}: {
  chain: ChainBlock[];
  difficulty: number;
}) {
  const target = "0".repeat(difficulty);
  return (
    <section>
      <h3 className="flex items-center gap-2 text-base font-semibold text-white">
        <Fingerprint className="h-5 w-5 text-arbitrum" />
        Block Integrity Verification
      </h3>
      <p className="mt-1 text-sm text-slate-400">
        Each block’s stored hash is continuously re-checked against a freshly
        calculated hash of its current data, nonce and previous hash.
      </p>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {chain.map((block) => {
          const matches =
            block.storedHash !== null && block.storedHash === block.hash;
          return (
            <motion.div
              layout
              key={block.index}
              className={cn(
                "rounded-2xl border bg-white/[0.03] p-5 backdrop-blur-xl transition-colors",
                block.status === "verified"
                  ? "border-emerald-500/30"
                  : block.status === "broken"
                    ? "border-orange-500/30"
                    : block.status === "reverify"
                      ? "border-amber-500/30"
                      : "border-rose-500/40"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-sm font-semibold text-white">
                  {block.index === 0
                    ? "Genesis Block"
                    : `Block ${block.index + 1}`}
                </h4>
                <StatusBadge status={block.status} />
              </div>

              <div className="mt-3 divide-y divide-white/5">
                <Row label="Stored Hash">
                  <Hash value={block.storedHash} />
                </Row>
                <Row label="Current Calculated Hash">
                  <code
                    className={cn(
                      "block truncate font-mono text-xs",
                      matches ? "text-emerald-300" : "text-rose-300"
                    )}
                  >
                    {truncateHash(block.hash, 12, 10)}
                  </code>
                </Row>
                <Row label="Previous Hash">
                  <Hash value={block.previousHash} />
                </Row>
                <Row label="Current Nonce">
                  <span className="font-mono text-xs text-slate-300">
                    {block.nonce.toLocaleString()}
                  </span>
                </Row>
                <Row label="Timestamp">
                  <span className="font-mono text-xs text-slate-300">
                    {block.minedAt
                      ? new Date(block.minedAt).toLocaleTimeString("en-US")
                      : "—"}
                  </span>
                </Row>
                <Row label="Difficulty">
                  <span className="font-mono text-xs text-slate-300">
                    starts with “{target}”
                  </span>
                </Row>
                <Row label="Verification Status">
                  <span
                    className={cn(
                      "text-xs font-semibold",
                      matches && block.mined
                        ? "text-emerald-400"
                        : "text-rose-400"
                    )}
                  >
                    {matches && block.mined
                      ? "✓ Block Verified"
                      : "Hash Mismatch Detected"}
                  </span>
                </Row>
              </div>

              <Explanation block={block} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
