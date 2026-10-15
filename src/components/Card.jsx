/**
 * The surface every panel in the suite sits on.
 *
 * The styling is here, in Tailwind, rather than behind a `.card` class: that
 * class was defined separately in four apps (p-3 in one, p-6 in another, no
 * padding in the design system itself), so the same `<Card>` rendered three
 * different ways depending on which app imported it.
 *
 * Padding is deliberately not included — most cards compose `CardHeader` and
 * `CardContent`, which bring their own. A bare card passes its own `p-*`.
 */
export function Card({ children, className = "", hover = false, ...props }) {
  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
        hover ? "cursor-pointer transition-shadow hover:shadow-md" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`p-card ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return (
    <h3
      className={`text-lg font-semibold text-slate-950 dark:text-white ${className}`}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "" }) {
  return (
    <p className={`text-sm text-slate-500 dark:text-slate-400 ${className}`}>
      {children}
    </p>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={`px-card pb-card ${className}`}>{children}</div>;
}
