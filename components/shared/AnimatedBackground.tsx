/**
 * Decorative background lighting: a faint grid plus soft animated radial glows
 * (top-left blue, top-right purple, bottom-center blue). Purely presentational —
 * rendered once at the app shell level and fixed behind all content.
 * `pointer-events-none` so it never blocks clicks. Opacity stays low and the
 * glows pulse gently (opacity only → GPU-friendly).
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-base"
    >
      {/* Faint grid */}
      <div className="absolute inset-0 bg-grid-faint bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Top-left — blue */}
      <div className="absolute -left-32 top-[-12%] h-[34rem] w-[34rem] rounded-full bg-arbitrum/20 blur-[120px] animate-glow-pulse" />

      {/* Top-right — purple */}
      <div
        className="absolute right-[-12%] top-[-6%] h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[130px] animate-glow-pulse"
        style={{ animationDelay: "3s" }}
      />

      {/* Bottom-center — blue */}
      <div
        className="absolute bottom-[-18%] left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-arbitrum/15 blur-[130px] animate-glow-pulse"
        style={{ animationDelay: "6s" }}
      />

      {/* Subtle top vignette so the navbar reads clearly */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-base to-transparent" />
    </div>
  );
}
