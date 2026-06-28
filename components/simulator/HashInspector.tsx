"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Microscope } from "lucide-react";
import type { ChainBlock } from "@/hooks/useBlockchain";
import { serializeBlock } from "@/lib/crypto";
import { cn } from "@/lib/utils";

/** Convert a hex string to a grouped binary string (first N bytes). */
function hexToBinary(hex: string, bytes: number): string {
  return hex
    .slice(0, bytes * 2)
    .split("")
    .map((c) => parseInt(c, 16).toString(2).padStart(4, "0"))
    .join("")
    .replace(/(.{8})/g, "$1 ")
    .trim();
}

interface Field {
  label: string;
  value: string;
  explain: string;
  mono?: boolean;
}

/** Collapsible SHA-256 hash inspector for a chosen block (feature 4). */
export function HashInspector({
  chain,
  difficulty,
}: {
  chain: ChainBlock[];
  difficulty: number;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);

  const block = chain[selected] ?? chain[0];
  if (!block) return null;

  const rawInput = serializeBlock({
    index: block.index,
    data: block.data,
    previousHash: block.previousHash,
    nonce: block.nonce,
  });
  const encoded = Array.from(new TextEncoder().encode(rawInput))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(" ");
  const leadingZeros = block.hash.match(/^0*/)?.[0].length ?? 0;

  const fields: Field[] = [
    {
      label: "Raw SHA-256 Input",
      value: rawInput,
      explain:
        "The exact string that gets hashed: block index, data, previous hash and nonce joined together.",
      mono: true,
    },
    {
      label: "Encoded Input (UTF-8 bytes)",
      value: encoded,
      explain:
        "SHA-256 operates on bytes, so the input string is first encoded to UTF-8 — shown here in hexadecimal.",
      mono: true,
    },
    {
      label: "Generated Hash",
      value: block.hash,
      explain:
        "The 256-bit SHA-256 digest of the input, written as 64 hexadecimal characters.",
      mono: true,
    },
    {
      label: "Leading Zero Count",
      value: `${leadingZeros} zero${leadingZeros === 1 ? "" : "s"}`,
      explain:
        "How many zeros the hash currently starts with. Proof-of-work needs at least the difficulty target.",
    },
    {
      label: "Difficulty Target",
      value: `starts with “${"0".repeat(difficulty)}” (${difficulty} zeros)`,
      explain:
        "The mining target. A hash is only valid when it begins with this many zeros.",
    },
    {
      label: "Hash Length",
      value: `${block.hash.length} hex chars · 256 bits`,
      explain:
        "SHA-256 always outputs exactly 256 bits regardless of input size — that fixed length is part of what makes it useful.",
    },
    {
      label: "Binary Representation (first 4 bytes)",
      value: `${hexToBinary(block.hash, 4)} …`,
      explain:
        "The same hash expressed in binary. The mining target really means ‘enough leading zero bits’.",
      mono: true,
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between p-5"
      >
        <span className="flex items-center gap-2 text-base font-semibold text-white">
          <Microscope className="h-5 w-5 text-accent" />
          Hash Inspector
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-slate-400 transition-transform duration-300",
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
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 p-5">
              {/* Block selector */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400">Inspecting:</span>
                {chain.map((b) => (
                  <button
                    key={b.index}
                    onClick={() => setSelected(b.index)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                      selected === b.index
                        ? "bg-accent/15 text-accent ring-1 ring-accent/40"
                        : "bg-white/5 text-slate-400 hover:text-white"
                    )}
                  >
                    {b.index === 0 ? "Genesis" : `Block ${b.index + 1}`}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {fields.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-white/5 bg-base/40 p-3"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {f.label}
                    </p>
                    <p
                      className={cn(
                        "mt-1 break-all text-sm text-slate-200",
                        f.mono && "font-mono text-xs"
                      )}
                    >
                      {f.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {f.explain}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
