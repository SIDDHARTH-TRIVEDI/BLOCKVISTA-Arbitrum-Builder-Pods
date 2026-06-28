"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Custom hero illustration: many small L2 transactions get "rolled up" and
 * batched into a single proof that settles on Ethereum L1. Animated with
 * Framer Motion to visualise the core Arbitrum value proposition.
 */
export function RollupIllustration() {
  // Cluster of small L2 transactions on the left.
  const txns = Array.from({ length: 9 });
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Rotating conic ring backdrop */}
      <div className="absolute inset-0 animate-spin-slow rounded-full conic-ring opacity-30 blur-md" />
      <div className="absolute inset-6 rounded-full border border-white/5 bg-base/40 backdrop-blur-sm" />

      <svg viewBox="0 0 400 400" className="relative h-full w-full">
        <defs>
          <linearGradient id="l2grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#28a0f0" />
            <stop offset="100%" stopColor="#5bb8ff" />
          </linearGradient>
          <linearGradient id="l1grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#627eea" />
            <stop offset="100%" stopColor="#9b6cff" />
          </linearGradient>
          <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* L2 transaction grid (left) */}
        <g>
          {txns.map((_, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            return (
              <motion.rect
                key={i}
                x={40 + col * 26}
                y={150 + row * 26}
                width={18}
                height={18}
                rx={4}
                fill="url(#l2grad)"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            );
          })}
        </g>

        {/* Flow lines into the batch */}
        {txns.slice(0, 3).map((_, i) => (
          <motion.line
            key={i}
            x1={120}
            y1={168 + i * 26}
            x2={196}
            y2={200}
            stroke="url(#l2grad)"
            strokeWidth={1.5}
            strokeDasharray="4 5"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}

        {/* Glowing particles travelling from transactions into the rollup */}
        {!reduced &&
          txns.slice(0, 3).map((_, i) => (
            <motion.circle
              key={`flow-${i}`}
              r={3}
              fill="#5bb8ff"
              initial={{ cx: 120, cy: 168 + i * 26, opacity: 0 }}
              animate={{ cx: [120, 196], cy: [168 + i * 26, 200], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}

        {/* Gentle pulse ring around the rollup node */}
        {!reduced && (
          <motion.rect
            x={196}
            y={172}
            width={56}
            height={56}
            rx={14}
            fill="none"
            stroke="#5bb8ff"
            strokeWidth={2}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 1.6,
              ease: "easeOut",
            }}
          />
        )}

        {/* Arbitrum rollup "batch" node (center) */}
        <motion.g
          filter="url(#soft)"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x={196}
            y={172}
            width={56}
            height={56}
            rx={14}
            fill="url(#l2grad)"
          />
          <text
            x={224}
            y={205}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#04122a"
          >
            ROLL
          </text>
        </motion.g>

        {/* Proof travelling to L1 */}
        <motion.circle
          r={5}
          fill="#9b6cff"
          initial={{ cx: 252, cy: 200 }}
          animate={{ cx: [252, 320], cy: [200, 110] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeInOut",
          }}
        />
        <line
          x1={252}
          y1={200}
          x2={320}
          y2={110}
          stroke="url(#l1grad)"
          strokeWidth={1.5}
          strokeDasharray="3 6"
          opacity={0.5}
        />
        {/* Second offset proof particle for a richer flow */}
        {!reduced && (
          <motion.circle
            r={3.5}
            fill="#627eea"
            initial={{ cx: 252, cy: 200, opacity: 0 }}
            animate={{ cx: [252, 320], cy: [200, 110], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 0.6,
              delay: 0.9,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Ethereum L1 settlement node (top right) with a breathing glow */}
        {!reduced && (
          <motion.circle
            cx={320}
            cy={114}
            r={28}
            fill="#9b6cff"
            style={{ filter: "blur(10px)" }}
            animate={{ opacity: [0.2, 0.55, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <motion.g
          filter="url(#soft)"
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon
            points="320,70 344,110 320,128 296,110"
            fill="url(#l1grad)"
          />
          <polygon
            points="320,134 344,116 320,158 296,116"
            fill="url(#l1grad)"
            opacity={0.7}
          />
        </motion.g>

        {/* Labels */}
        <text x={78} y={138} fontSize="11" fill="#7f93b8" fontWeight="600">
          L2 · Arbitrum
        </text>
        <text x={300} y={58} fontSize="11" fill="#7f93b8" fontWeight="600">
          L1 · Ethereum
        </text>
      </svg>
    </div>
  );
}
