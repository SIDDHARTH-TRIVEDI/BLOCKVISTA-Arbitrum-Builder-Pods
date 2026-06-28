"use client";

import { motion } from "framer-motion";
import { AlertCircle, Search, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ChartPoint, ChartRange } from "@/types";
import { cn, formatUsd } from "@/lib/utils";

interface PriceChartProps {
  points: ChartPoint[];
  range: ChartRange;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const HEIGHT = 300;
const PAD = { top: 16, right: 16, bottom: 28, left: 64 };

/** Format an x-axis / tooltip timestamp based on the active range. */
function formatTs(ts: number, range: ChartRange): string {
  const d = new Date(ts);
  if (range === "1H" || range === "24H") {
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  if (range === "7D" || range === "30D") {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

/** Interactive area chart: crosshair, tooltip, drag-to-zoom, responsive. */
export function PriceChart({
  points,
  range,
  loading,
  error,
  onRetry,
}: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  // Zoom domain as absolute indices into `points` (null = full range).
  const [zoom, setZoom] = useState<{ start: number; end: number } | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);

  // Responsive width via ResizeObserver.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reset zoom/hover whenever the underlying series changes.
  useEffect(() => {
    setZoom(null);
    setHover(null);
    setDrag(null);
  }, [points, range]);

  const view = useMemo(() => {
    if (!zoom) return points;
    return points.slice(zoom.start, zoom.end + 1);
  }, [points, zoom]);

  const geom = useMemo(() => {
    if (width === 0 || view.length < 2) return null;
    const innerW = width - PAD.left - PAD.right;
    const innerH = HEIGHT - PAD.top - PAD.bottom;
    const prices = view.map((p) => p[1]);
    let min = Math.min(...prices);
    let max = Math.max(...prices);
    if (min === max) {
      min -= min * 0.01 || 1;
      max += max * 0.01 || 1;
    }
    const xFor = (i: number) =>
      PAD.left + (view.length === 1 ? 0 : (i / (view.length - 1)) * innerW);
    const yFor = (price: number) =>
      PAD.top + (1 - (price - min) / (max - min)) * innerH;

    const line = view.map((p, i) => `${xFor(i)},${yFor(p[1])}`).join(" ");
    const area =
      `${PAD.left},${PAD.top + innerH} ` +
      view.map((p, i) => `${xFor(i)},${yFor(p[1])}`).join(" ") +
      ` ${PAD.left + innerW},${PAD.top + innerH}`;

    return { innerW, innerH, min, max, xFor, yFor, line, area };
  }, [width, view]);

  const up = view.length >= 2 ? view[view.length - 1][1] >= view[0][1] : true;
  const stroke = up ? "#34d399" : "#fb7185";
  const gradId = up ? "chart-grad-up" : "chart-grad-down";

  /* ----------------------------- states ----------------------------- */
  if (error && !loading) {
    return (
      <ChartShell containerRef={containerRef}>
        <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-slate-400">
          <AlertCircle className="h-6 w-6 text-rose-400" />
          <p>{error}</p>
          <button
            onClick={onRetry}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-white hover:border-arbitrum/50"
          >
            Retry
          </button>
        </div>
      </ChartShell>
    );
  }

  if (loading || !geom) {
    return (
      <ChartShell containerRef={containerRef}>
        <div className="skeleton h-full w-full rounded-xl" />
      </ChartShell>
    );
  }

  // Pointer → nearest data index within the inner plot.
  const indexFromX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = clientX - rect.left;
    const t = (x - PAD.left) / geom.innerW;
    const i = Math.round(t * (view.length - 1));
    return Math.max(0, Math.min(view.length - 1, i));
  };

  const commitZoom = () => {
    if (drag && Math.abs(drag.to - drag.from) >= 2 && zoom === null) {
      const lo = Math.min(drag.from, drag.to);
      const hi = Math.max(drag.from, drag.to);
      setZoom({ start: lo, end: hi });
    } else if (drag && zoom) {
      // When already zoomed, map the local indices back to absolute ones.
      if (Math.abs(drag.to - drag.from) >= 2) {
        const lo = zoom.start + Math.min(drag.from, drag.to);
        const hi = zoom.start + Math.max(drag.from, drag.to);
        setZoom({ start: lo, end: hi });
      }
    }
    setDrag(null);
  };

  const hoverPoint = hover != null ? view[hover] : null;

  // Y-axis gridline values.
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(
    (f) => geom.max - f * (geom.max - geom.min)
  );

  return (
    <ChartShell containerRef={containerRef}>
      {zoom && (
        <button
          onClick={() => setZoom(null)}
          className="absolute right-2 top-2 z-10 flex items-center gap-1.5 rounded-lg border border-white/10 bg-base/80 px-2.5 py-1 text-xs font-medium text-slate-300 backdrop-blur hover:text-white"
        >
          <ZoomIn className="h-3.5 w-3.5" />
          Reset zoom
        </button>
      )}

      <svg
        width={width}
        height={HEIGHT}
        className="touch-none select-none"
        onMouseLeave={() => {
          setHover(null);
          setDrag(null);
        }}
        onMouseMove={(e) => {
          const i = indexFromX(e.clientX);
          if (i == null) return;
          setHover(i);
          if (drag) setDrag({ ...drag, to: i });
        }}
        onMouseDown={(e) => {
          const i = indexFromX(e.clientX);
          if (i != null) setDrag({ from: i, to: i });
        }}
        onMouseUp={commitZoom}
      >
        <defs>
          <linearGradient id="chart-grad-up" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="chart-grad-down" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines + price labels */}
        {ticks.map((price, i) => {
          const y = geom.yFor(price);
          return (
            <g key={i}>
              <line
                x1={PAD.left}
                y1={y}
                x2={width - PAD.right}
                y2={y}
                stroke="rgba(148,163,184,0.10)"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[10px]"
              >
                {formatUsd(price)}
              </text>
            </g>
          );
        })}

        {/* X labels (first / middle / last) */}
        {[0, Math.floor((view.length - 1) / 2), view.length - 1].map((idx) => (
          <text
            key={idx}
            x={geom.xFor(idx)}
            y={HEIGHT - 8}
            textAnchor={idx === 0 ? "start" : idx === view.length - 1 ? "end" : "middle"}
            className="fill-slate-500 text-[10px]"
          >
            {formatTs(view[idx][0], range)}
          </text>
        ))}

        {/* Area + animated line */}
        <motion.polygon
          key={`area-${zoom?.start}-${zoom?.end}-${range}`}
          points={geom.area}
          fill={`url(#${gradId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.polyline
          key={`line-${zoom?.start}-${zoom?.end}-${range}`}
          points={geom.line}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        {/* Drag-to-zoom selection */}
        {drag && Math.abs(drag.to - drag.from) >= 1 && (
          <rect
            x={geom.xFor(Math.min(drag.from, drag.to))}
            y={PAD.top}
            width={Math.abs(geom.xFor(drag.to) - geom.xFor(drag.from))}
            height={geom.innerH}
            fill="rgba(40,160,240,0.15)"
            stroke="rgba(40,160,240,0.4)"
          />
        )}

        {/* Crosshair + hover dot */}
        {hoverPoint && (
          <g>
            <line
              x1={geom.xFor(hover as number)}
              y1={PAD.top}
              x2={geom.xFor(hover as number)}
              y2={PAD.top + geom.innerH}
              stroke="rgba(148,163,184,0.4)"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <circle
              cx={geom.xFor(hover as number)}
              cy={geom.yFor(hoverPoint[1])}
              r={4.5}
              fill={stroke}
              stroke="#050816"
              strokeWidth={2}
            />
          </g>
        )}
      </svg>

      {/* Tooltip */}
      {hoverPoint && (
        <div
          className="pointer-events-none absolute top-3 z-10 rounded-lg border border-white/10 bg-base/90 px-3 py-2 text-xs shadow-card backdrop-blur"
          style={{
            left: Math.min(
              Math.max(geom.xFor(hover as number) - 60, 8),
              Math.max(width - 128, 8)
            ),
          }}
        >
          <p className="font-semibold text-white">{formatUsd(hoverPoint[1])}</p>
          <p className="mt-0.5 text-slate-400">
            {new Date(hoverPoint[0]).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      )}

      <p className="pointer-events-none absolute bottom-1 left-1/2 hidden -translate-x-1/2 items-center gap-1 text-[10px] text-slate-600 sm:flex">
        <Search className="h-3 w-3" /> drag across the chart to zoom
      </p>
    </ChartShell>
  );
}

/** Fixed-height responsive container shared by all chart states. */
function ChartShell({
  children,
  containerRef,
}: {
  children: React.ReactNode;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: HEIGHT }}
    >
      {children}
    </div>
  );
}
