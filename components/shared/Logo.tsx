import { cn } from "@/lib/utils";

/**
 * BLOCKVISTA brand mark — a blockchain-inspired "B" built from stacked blocks,
 * filled with the blue → cyan → purple brand gradient.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="bv-logo-grad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#28a0f0" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#9b6cff" />
        </linearGradient>
      </defs>

      {/* "B" composed of blocks — the spine, two bars and two bowls. */}
      <g fill="url(#bv-logo-grad)">
        <rect x="7" y="5" width="4.5" height="22" rx="1.6" />
        <rect x="7" y="5" width="11" height="4.5" rx="1.6" />
        <rect x="13.5" y="5" width="4.5" height="9" rx="1.6" />
        <rect x="7" y="13.5" width="12" height="4.5" rx="1.6" />
        <rect x="14.5" y="13.5" width="4.5" height="11" rx="1.6" />
        <rect x="7" y="22.5" width="12" height="4.5" rx="1.6" />
      </g>

      {/* Chain node accents nodding to the blockchain theme. */}
      <circle cx="23.5" cy="9" r="1.7" fill="#22d3ee" />
      <circle cx="23.5" cy="23" r="1.7" fill="#9b6cff" />
      <line
        x1="23.5"
        y1="10.7"
        x2="23.5"
        y2="21.3"
        stroke="url(#bv-logo-grad)"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
    </svg>
  );
}
