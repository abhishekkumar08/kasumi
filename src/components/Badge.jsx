import { cn } from "../utils/cn.js";

const tones = {
  // Primary text on a fill: muted-on-muted fails once glass stacks fills.
  neutral: "border-line bg-surface-muted text-fg",
  accent: "border-transparent bg-accent text-fg-on-accent",
  outline: "border-line-strong bg-transparent text-fg-muted",
  success: "border-success-line bg-success-subtle text-success-fg",
  warning: "border-warning-line bg-warning-subtle text-warning-fg",
  error: "border-error-line bg-error-subtle text-error-fg",
  info: "border-info-line bg-info-subtle text-info-fg",
};

// Names callers used before tones existed.
const legacy = { default: "success", secondary: "neutral", danger: "error" };

const sizes = {
  sm: "px-chip-x py-0.5 text-caption",
  md: "px-chip-x py-chip-y text-caption",
  lg: "px-3 py-1 text-label",
  // A number on a nav item or tab: round at one digit, a pill past that.
  count: "h-5 min-w-5 justify-center px-1.5 text-caption tabular-nums",
};
sizes.default = sizes.md;

/**
 * A short status label. `whitespace-nowrap` because a pill that wraps stops
 * being a pill — in a narrow table column the text spilled outside the shape.
 *
 * @param {Parameters<typeof import("../index").Badge>[0]} props
 */
export function Badge({ children, tone, variant, size = "md", className, ...props }) {
  const key = tone ?? legacy[variant] ?? variant ?? "neutral";
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-pill border font-medium",
        tones[key] ?? tones.neutral,
        sizes[size] ?? sizes.md,
        className
      )}
    >
      {children}
    </span>
  );
}
