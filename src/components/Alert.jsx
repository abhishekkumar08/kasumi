import { cn } from "../utils/cn.js";

const tones = {
  error: "border-error-line bg-error-subtle text-error-fg",
  warning: "border-warning-line bg-warning-subtle text-warning-fg",
  success: "border-success-line bg-success-subtle text-success-fg",
  info: "border-info-line bg-info-subtle text-info-fg",
};

/**
 * Inline message attached to the thing it is about — a failed submit, a
 * blocked action. For transient page-level feedback use `notify` instead.
 * Errors interrupt (`role="alert"`); everything else waits its turn.
 *
 * @param {Parameters<typeof import("../index").Alert>[0]} props
 */
export function Alert({
  children,
  title,
  action,
  tone = "error",
  className,
  ...props
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-control border px-control-x py-control-y text-body animate-enter",
        tones[tone] ?? tones.error,
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        {children}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
