const tones = {
  error:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300",
  warning:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",
  success:
    "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300",
  info: "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300",
};

/**
 * Inline message attached to the thing it is about — a failed form submit, a
 * blocked action. For transient, page-level feedback use `notify` instead.
 *
 * Replaces split-pay's `.inline-alert` class plus the three places that had
 * hand-written the same rose box.
 */
export function Alert({ children, tone = "error", className = "", ...props }) {
  return (
    <div
      role="alert"
      className={`rounded-lg border px-control-x py-control-y text-sm ${tones[tone] || tones.error} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
