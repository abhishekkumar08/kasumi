import { Card } from "./Card.jsx";
export function LoadingSpinner({
  size = "default",
  className = "",
  color = "primary",
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    default: "h-8 w-8 border-2",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-4",
  };

  const colors = {
    primary: "border-primary-600 dark:border-primary-400",
    white: "border-white",
    gray: "border-gray-600 dark:border-gray-400",
    emerald: "border-emerald-600 dark:border-emerald-400",
  };

  return (
    <div
      className={`animate-spin rounded-full border-t-transparent ${sizes[size]} ${colors[color]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

export function LoadingOverlay({ message = "Loading..." }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-gray-900 dark:text-white font-medium">{message}</p>
      </div>
    </div>
  );
}

export function LoadingCard({ className = "" }) {
  return (
    <div className={`card p-6 ${className}`}>
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      </div>
    </div>
  );
}

export function LoadingTable({ rows = 5, cols = 4 }) {
  return (
    <Card className="overflow-hidden">
      <div className="animate-pulse">
        <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          >
            {[...Array(cols)].map((_, i) => (
              <div
                key={i}
                className="h-4 bg-gray-300 dark:bg-gray-600 rounded"
              />
            ))}
          </div>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {[...Array(rows)].map((_, rowIndex) => (
            <div key={rowIndex} className="p-4">
              <div
                className="grid gap-4"
                style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
              >
                {[...Array(cols)].map((_, colIndex) => (
                  <div
                    key={colIndex}
                    className="h-4 bg-gray-200 dark:bg-gray-700 rounded"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function LoadingPage() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded" />
        ))}
      </div>
      <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded" />
    </div>
  );
}
