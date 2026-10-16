import { cn } from "../utils/cn.js";
import { Button } from "./Button.jsx";

/** @param {Parameters<typeof import("../index").EmptyState>[0]} props */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  actionLabel,
  className,
}) {
  return (
    <div className={cn("py-section text-center animate-enter", className)}>
      {Icon && (
        <div className="mb-4 flex justify-center">
          {/* 32px glyph, not a 64px illustration — a ledger's empty state is a
              note, not a poster. */}
          <Icon aria-hidden="true" className="h-8 w-8 text-fg-subtle" />
        </div>
      )}
      <h3 className="mb-2 text-body-lg font-semibold text-fg">{title}</h3>
      {description && (
        <p className="mx-auto mb-6 max-w-md text-body text-fg-muted">
          {description}
        </p>
      )}
      {/* `action` is a handler (with `actionLabel`) or a ready element, such
          as a link-styled Button, when one button isn't enough. */}
      {typeof action === "function"
        ? actionLabel && <Button onClick={action}>{actionLabel}</Button>
        : action}
    </div>
  );
}
