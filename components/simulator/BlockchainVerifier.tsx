"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Loader2,
  ShieldCheck,
  Unlink,
  X,
  type LucideIcon,
  Boxes,
  CheckCircle2,
  XCircle,
  Timer,
  Wifi,
} from "lucide-react";
import type { ChainBlock, VerificationEntry } from "@/hooks/useBlockchain";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { cn, formatInt } from "@/lib/utils";

const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

interface VerifierProps {
  chain: ChainBlock[];
  verify: () => Promise<VerificationEntry[]>;
  verificationTimeMs: number;
  disabled: boolean;
}

type Phase = "idle" | "checking" | "done";

/** Animated, block-by-block "Verify Entire Blockchain" with a report. */
export function BlockchainVerifier({
  chain,
  verify,
  verificationTimeMs,
  disabled,
}: VerifierProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [snapshot, setSnapshot] = useState<ChainBlock[]>([]);
  const [entries, setEntries] = useState<VerificationEntry[]>([]);
  const [checkedTo, setCheckedTo] = useState(-1);

  const run = async () => {
    if (phase === "checking" || disabled) return;
    const snap = chain;
    setSnapshot(snap);
    const result = await verify(); // real re-hash pass + timing
    setEntries(result);
    setPhase("checking");
    setCheckedTo(-1);

    for (let i = 0; i < snap.length; i++) {
      setCheckedTo(i);
      await sleep(500);
      if (!result[i]?.valid) break; // stop at the first invalid block
    }
    setPhase("done");
  };

  const total = snapshot.length;
  const validCount = entries.filter((e) => e.valid).length;
  const invalidCount = total - validCount;
  const brokenLinks = snapshot.filter((b) => b.status === "broken").length;
  const secure = total > 0 && invalidCount === 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold text-white">
            <ShieldCheck className="h-5 w-5 text-arbitrum" />
            Blockchain Verification
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Validate every block in order and generate an integrity report.
          </p>
        </div>
        <Button onClick={run} size="lg" disabled={disabled || phase === "checking"}>
          {phase === "checking" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying…
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Verify Entire Blockchain
            </>
          )}
        </Button>
      </div>

      {/* Block-by-block checklist */}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 space-y-2 overflow-hidden"
          >
            {snapshot.map((b, i) => {
              const reached = checkedTo >= i;
              const entry = entries[i];
              const isChecking =
                phase === "checking" && checkedTo === i;
              return (
                <motion.li
                  key={b.index}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: reached ? 1 : 0.35, x: 0 }}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-base/40 px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-300">
                    {isChecking ? "Checking " : ""}
                    {b.index === 0 ? "Genesis Block" : `Block ${b.index + 1}`}
                    {isChecking ? "…" : ""}
                  </span>
                  {!reached ? (
                    <span className="text-xs text-slate-600">queued</span>
                  ) : isChecking ? (
                    <Loader2 className="h-4 w-4 animate-spin text-arbitrum" />
                  ) : entry?.valid ? (
                    <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                      <Check className="h-4 w-4" /> Valid
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-semibold text-rose-400">
                      <X className="h-4 w-4" /> Invalid
                      <span className="font-normal text-rose-300/80">
                        · {entry?.reason}
                      </span>
                    </span>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Report cards */}
      <AnimatePresence>
        {phase === "done" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6"
          >
            <h4 className="mb-3 text-sm font-semibold text-white">
              Blockchain Verification Report
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <ReportCard icon={Boxes} label="Total Blocks" accent="text-arbitrum">
                <AnimatedNumber value={total} format={(n) => formatInt(Math.round(n))} />
              </ReportCard>
              <ReportCard
                icon={CheckCircle2}
                label="Valid Blocks"
                accent="text-emerald-400"
              >
                <AnimatedNumber value={validCount} format={(n) => formatInt(Math.round(n))} />
              </ReportCard>
              <ReportCard
                icon={XCircle}
                label="Invalid Blocks"
                accent={invalidCount > 0 ? "text-rose-400" : "text-slate-400"}
              >
                <AnimatedNumber value={invalidCount} format={(n) => formatInt(Math.round(n))} />
              </ReportCard>
              <ReportCard
                icon={Unlink}
                label="Broken Links"
                accent={brokenLinks > 0 ? "text-rose-400" : "text-slate-400"}
              >
                <AnimatedNumber value={brokenLinks} format={(n) => formatInt(Math.round(n))} />
              </ReportCard>
              <ReportCard icon={Timer} label="Verification Time" accent="text-ethereum">
                <AnimatedNumber
                  value={verificationTimeMs}
                  format={(n) => `${n.toFixed(1)}ms`}
                />
              </ReportCard>
              <ReportCard
                icon={Wifi}
                label="Network Status"
                accent={secure ? "text-emerald-400" : "text-rose-400"}
              >
                <span className={secure ? "text-emerald-400" : "text-rose-400"}>
                  {secure ? "Secure" : "Compromised"}
                </span>
              </ReportCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ReportCard({
  icon: Icon,
  label,
  accent,
  children,
}: {
  icon: LucideIcon;
  label: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-base/40 p-3">
      <div className="flex items-center gap-1.5 text-slate-400">
        <Icon className={cn("h-3.5 w-3.5", accent)} />
        <span className="text-[10px] font-medium uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className="mt-1.5 text-base font-bold text-white">{children}</p>
    </div>
  );
}
