export default function LoadingSkeleton({ view }: { view: 'month' | 'week' | 'day' }) {
  if (view === 'month') {
    return (
      <div className="flex-1 p-4">
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-8 bg-gray-200 rounded animate-pulse"
            />
          ))}
        </div>
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-gray-200 rounded animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (view === 'week') {
    return (
      <div className="flex-1 p-4">
        {/* Day headers */}
        <div className="grid grid-cols-8 gap-2 mb-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-16 bg-gray-200 rounded animate-pulse"
            />
          ))}
        </div>
        {/* Time slots */}
        <div className="space-y-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  // Day view
  return (
    <div className="flex-1 p-4">
      {/* Day header */}
      <div className="h-20 bg-gray-200 rounded animate-pulse mb-4" />
      {/* Time slots */}
      <div className="space-y-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
        ))}
      </div>
    </div>
  );
}

