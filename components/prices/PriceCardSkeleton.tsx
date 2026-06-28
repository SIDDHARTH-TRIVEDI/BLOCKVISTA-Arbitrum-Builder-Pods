/** Loading placeholder that mirrors the PriceCard layout with a shimmer. */
export function PriceCardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="skeleton h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <div className="skeleton h-3.5 w-24 rounded" />
            <div className="skeleton h-2.5 w-10 rounded" />
          </div>
        </div>
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>

      <div className="mt-6 space-y-2">
        <div className="skeleton h-2.5 w-20 rounded" />
        <div className="skeleton h-8 w-36 rounded" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
        <div className="space-y-2">
          <div className="skeleton h-2.5 w-16 rounded" />
          <div className="skeleton h-3.5 w-20 rounded" />
        </div>
        <div className="space-y-2">
          <div className="skeleton h-2.5 w-16 rounded" />
          <div className="skeleton h-3.5 w-20 rounded" />
        </div>
      </div>
    </div>
  );
}
