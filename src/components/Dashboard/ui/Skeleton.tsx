/** Placeholder rows in the shape of a list while it loads. */
export function ListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="divide-y divide-brand-white-200"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-4">
          <span className="size-10 shrink-0 motion-safe:animate-pulse rounded-md bg-brand-white-300" />
          <span className="h-4 flex-1 motion-safe:animate-pulse rounded bg-brand-white-300" />
          <span className="hidden h-4 w-24 motion-safe:animate-pulse rounded bg-brand-white-300 sm:block" />
          <span className="h-4 w-16 motion-safe:animate-pulse rounded bg-brand-white-300" />
        </div>
      ))}
    </div>
  );
}

export function BlockSkeleton({ className = "h-32" }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`motion-safe:animate-pulse rounded-lg bg-brand-white-300 ${className}`}
    />
  );
}
