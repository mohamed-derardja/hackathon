export function LoadingSkeleton({ rows = 3, className = '' }: { rows?: number; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="glass-sm p-5 animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-white/5" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-white/5 rounded-full w-1/3" />
              <div className="h-2 bg-white/5 rounded-full w-1/4" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2 bg-white/5 rounded-full w-full" />
            <div className="h-2 bg-white/5 rounded-full w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
