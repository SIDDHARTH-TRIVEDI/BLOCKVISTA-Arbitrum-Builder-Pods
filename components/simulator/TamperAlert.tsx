"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Fingerprint, Link2Off, ShieldX } from "lucide-react";

/** Floating, animated warning shown while the chain is compromised. */
export function FloatingTamperWarning({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/80 px-4 py-3 shadow-[0_0_40px_-8px_rgba(244,63,94,0.6)] backdrop-blur-xl"
          role="alert"
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500/20 text-rose-400"
          >
            <AlertTriangle className="h-5 w-5" />
          </motion.span>
          <div>
            <p className="text-sm font-bold text-rose-200">
              Blockchain Integrity Compromised
            </p>
            <p className="text-xs text-rose-300/70">
              A block was modified after mining.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const REASONS = [
  {
    icon: Fingerprint,
    title: "Hash changed",
    body: "Editing the block changed its data, so its freshly calculated SHA-256 hash no longer matches the hash stored when it was mined.",
  },
  {
    icon: Link2Off,
    title: "Previous hash mismatch",
    body: "Every block stores the previous block’s hash. Because that hash changed, the following block now points to a hash that no longer exists.",
  },
  {
    icon: ShieldX,
    title: "Cryptographic integrity broken",
    body: "With one link broken, every block after it is invalid too. Re-mining is required to restore a consistent, tamper-evident chain.",
  },
];

/** Inline explanation panel detailing why the chain is invalid. */
export function IntegrityExplanationPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] p-5 backdrop-blur-xl"
    >
      <h3 className="flex items-center gap-2 text-base font-semibold text-rose-200">
        <AlertTriangle className="h-5 w-5 text-rose-400" />
        Why did the blockchain become invalid?
      </h3>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {REASONS.map((r) => (
          <div
            key={r.title}
            className="rounded-xl border border-white/5 bg-base/40 p-4"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
              <r.icon className="h-5 w-5" />
            </div>
            <h4 className="mt-3 text-sm font-semibold text-white">{r.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {r.body}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
