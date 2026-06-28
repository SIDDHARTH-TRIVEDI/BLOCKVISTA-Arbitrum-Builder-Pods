"use client";

import { Link2, Unlink } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Visual link between two blocks. Green & animated when the chain is intact,
 * red & "broken" when the upstream block is invalid.
 */
export function ChainConnector({ intact }: { intact: boolean }) {
  return (
    <div className="flex items-center justify-center lg:flex-col">
      {/* Horizontal line on desktop, vertical on mobile */}
      <span
        className={cn(
          "h-8 w-px lg:h-px lg:w-10",
          intact
            ? "bg-gradient-to-b from-emerald-400/60 to-emerald-400/60 lg:bg-gradient-to-r"
            : "bg-rose-500/50"
        )}
      />
      <motion.span
        initial={{ scale: 0.8 }}
        animate={intact ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={{ duration: 1.8, repeat: intact ? Infinity : 0 }}
        className={cn(
          "flex h-9 w-9 flex-none items-center justify-center rounded-full border",
          intact
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
            : "border-rose-500/40 bg-rose-500/15 text-rose-400"
        )}
      >
        {intact ? (
          <Link2 className="h-4 w-4" />
        ) : (
          <Unlink className="h-4 w-4" />
        )}
      </motion.span>
      <span
        className={cn(
          "h-8 w-px lg:h-px lg:w-10",
          intact
            ? "bg-gradient-to-b from-emerald-400/60 to-emerald-400/60 lg:bg-gradient-to-r"
            : "bg-rose-500/50"
        )}
      />
    </div>
  );
}
