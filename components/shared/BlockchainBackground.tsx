"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Decorative animated Web3 background: ~18 semi-transparent blockchain cubes
 * that slowly float and rotate, connected by faint glowing lines, with a gentle
 * mouse-parallax. Purely presentational, fixed behind all content, and never
 * blocks pointer events. GPU-accelerated (transform/opacity only) and fully
 * disabled under `prefers-reduced-motion`.
 *
 * Block definitions are a fixed, deterministic list so server and client render
 * identically (no hydration mismatch / no Math.random).
 */

interface Block {
  x: number; // % from left
  y: number; // % from top
  size: number; // px
  depth: number; // 0..1, drives parallax strength + size feel
  dur: number; // float duration (s)
  delay: number; // animation delay (s)
  drift: number; // vertical drift px (negative = up)
  rot: number; // rotation degrees
}

// Spread toward the edges so the center (where content lives) stays calm.
const BLOCKS: Block[] = [
  { x: 5, y: 16, size: 54, depth: 0.9, dur: 22, delay: 0, drift: -20, rot: 4 },
  { x: 14, y: 64, size: 30, depth: 0.5, dur: 26, delay: 2, drift: -14, rot: -3 },
  { x: 3, y: 82, size: 40, depth: 0.7, dur: 24, delay: 1, drift: -18, rot: 5 },
  { x: 22, y: 30, size: 22, depth: 0.35, dur: 30, delay: 3, drift: -10, rot: -2 },
  { x: 26, y: 88, size: 28, depth: 0.45, dur: 28, delay: 1.5, drift: -12, rot: 3 },
  { x: 40, y: 10, size: 24, depth: 0.4, dur: 27, delay: 2.5, drift: -12, rot: -4 },
  { x: 48, y: 78, size: 18, depth: 0.3, dur: 32, delay: 0.5, drift: -9, rot: 2 },
  { x: 58, y: 14, size: 20, depth: 0.32, dur: 29, delay: 3.5, drift: -10, rot: 3 },
  { x: 62, y: 90, size: 34, depth: 0.6, dur: 25, delay: 1, drift: -16, rot: -5 },
  { x: 73, y: 26, size: 30, depth: 0.5, dur: 26, delay: 2, drift: -14, rot: 4 },
  { x: 78, y: 70, size: 46, depth: 0.85, dur: 23, delay: 0.8, drift: -20, rot: -3 },
  { x: 88, y: 12, size: 26, depth: 0.42, dur: 28, delay: 2.2, drift: -12, rot: 5 },
  { x: 94, y: 48, size: 36, depth: 0.65, dur: 24, delay: 1.4, drift: -16, rot: -4 },
  { x: 90, y: 86, size: 22, depth: 0.36, dur: 31, delay: 3, drift: -10, rot: 3 },
  { x: 34, y: 50, size: 16, depth: 0.25, dur: 34, delay: 1.8, drift: -8, rot: -2 },
  { x: 68, y: 56, size: 16, depth: 0.25, dur: 33, delay: 0.3, drift: -8, rot: 2 },
  { x: 16, y: 40, size: 20, depth: 0.3, dur: 30, delay: 2.8, drift: -10, rot: 4 },
  { x: 83, y: 38, size: 18, depth: 0.28, dur: 31, delay: 1.1, drift: -9, rot: -3 },
];

// Connect a handful of nearby blocks with faint lines.
const LINES: [number, number][] = [
  [0, 16],
  [16, 1],
  [1, 2],
  [3, 14],
  [14, 6],
  [5, 7],
  [7, 9],
  [9, 17],
  [17, 12],
  [12, 13],
  [10, 15],
  [15, 8],
  [11, 12],
];

export function BlockchainBackground() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  // Smooth, rAF-throttled mouse parallax via CSS custom properties.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      root.style.setProperty("--px", cx.toFixed(4));
      root.style.setProperty("--py", cy.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
    >
      {/* Glowing connection lines */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="bg-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#28a0f0" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#9b6cff" />
          </linearGradient>
        </defs>
        {LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={`${BLOCKS[a].x}%`}
            y1={`${BLOCKS[a].y}%`}
            x2={`${BLOCKS[b].x}%`}
            y2={`${BLOCKS[b].y}%`}
            stroke="url(#bg-line)"
            strokeWidth={1}
            className="animate-line-pulse"
            style={{ animationDelay: `${(i % 5) * 0.8}s` }}
          />
        ))}
      </svg>

      {/* Floating cubes — outer wrapper does parallax, inner does float/rotate */}
      {BLOCKS.map((b, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            transform: `translate3d(calc(var(--px) * ${(
              b.depth * 46
            ).toFixed(1)}px), calc(var(--py) * ${(b.depth * 46).toFixed(
              1
            )}px), 0)`,
            willChange: "transform",
          }}
        >
          <div
            className="rounded-[22%] border border-white/10 bg-white/[0.04]"
            style={{
              width: b.size,
              height: b.size,
              opacity: 0.06 + b.depth * 0.05,
              boxShadow: "inset 0 0 12px rgba(40,160,240,0.25)",
              ...(reduced
                ? {}
                : {
                    ["--drift" as string]: `${b.drift}px`,
                    ["--rot" as string]: `${b.rot}deg`,
                    animation: `block-drift ${b.dur}s ease-in-out ${b.delay}s infinite`,
                  }),
            }}
          />
        </div>
      ))}
    </div>
  );
}
