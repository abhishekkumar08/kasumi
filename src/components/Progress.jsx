import { useId } from "react";
import { cn } from "../utils/cn.js";

const fills = {
  accent: "bg-accent",
  success: "bg-success-emphasis",
  warning: "bg-warning-emphasis",
  error: "bg-error-emphasis",
  info: "bg-info-emphasis",
};

const heights = { sm: "h-1.5", md: "h-2.5" };

/**
 * A share of a whole: budget used, category of spend, a score. Announced as a
 * progressbar with its value; `label` names it (or `aria-label` /
 * `aria-labelledby` when a visible heading already does), `valueLabel`
 * replaces the default "40%" with something like "₹4,000 of ₹10,000".
 *
 * @param {Parameters<typeof import("../index").Progress>[0]} props
 */
export function Progress({
  value,
  max = 100,
  label,
  valueLabel,
  tone = "accent",
  size = "md",
  showValue = true,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}) {
  const id = useId();
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const text = valueLabel ?? `${Math.round(percent)}%`;

  return (
    <div className={cn("min-w-0", className)}>
      {(label || showValue) && (
        <div className="mb-1 flex items-baseline justify-between gap-3 text-caption">
          {label && (
            <span id={`${id}-label`} className="truncate text-fg-muted">
              {label}
            </span>
          )}
          {showValue && (
            <span className="shrink-0 font-semibold tabular-nums text-fg">
              {text}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ? undefined : ariaLabel}
        aria-labelledby={label ? `${id}-label` : ariaLabelledBy}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={text}
        className={cn(
          "overflow-hidden rounded-pill bg-surface-muted",
          heights[size] ?? heights.md
        )}
      >
        {/* Width is data, so it's the one inline style the suite allows. */}
        <div
          className={cn(
            "h-full rounded-pill transition-[width] duration-slow ease-standard",
            fills[tone] ?? fills.accent
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
