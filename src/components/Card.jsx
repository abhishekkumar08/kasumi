import { cn } from "../utils/cn.js";

const surfaces = {
  default: "border border-line bg-surface shadow-raised",
  glass: "surface-glass",
};

const interactiveSurfaces = {
  default:
    "cursor-pointer transition-shadow duration-base ease-standard hover:shadow-overlay",
  glass: "cursor-pointer surface-glass-interactive",
};

const paddings = { none: "", sm: "p-card-sm", md: "p-card" };

/**
 * The surface every panel sits on. `variant="glass"` is the suite's frosted
 * look; `interactive` adds hover feedback and belongs only on cards that do
 * something when clicked.
 *
 * Padding defaults to none because most cards compose `CardHeader` and
 * `CardContent`, which bring their own.
 */
export function Card({
  children,
  variant = "default",
  interactive = false,
  padding = "none",
  className,
  as: Tag = "div",
  ...props
}) {
  return (
    <Tag
      className={cn(
        "rounded-card",
        surfaces[variant] ?? surfaces.default,
        interactive &&
          (interactiveSurfaces[variant] ?? interactiveSurfaces.default),
        paddings[padding] ?? "",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ children, className }) {
  return <div className={cn("p-card", className)}>{children}</div>;
}

export function CardTitle({ children, className, as: Tag = "h3" }) {
  return <Tag className={cn("text-title text-fg", className)}>{children}</Tag>;
}

export function CardDescription({ children, className }) {
  return <p className={cn("text-body text-fg-muted", className)}>{children}</p>;
}

export function CardContent({ children, className }) {
  return <div className={cn("px-card pb-card", className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-2 border-t border-line px-card py-4",
        className
      )}
    >
      {children}
    </div>
  );
}
