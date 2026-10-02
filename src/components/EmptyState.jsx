import { Button } from "./Button.jsx";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  actionLabel,
  className = "",
}) {
  return (
    <div className={`text-center py-12 ${className}`}>
      {Icon && (
        <div className="flex justify-center mb-4">
          {/* 32px glyph, not a 64px illustration — a ledger's empty state is a
              note, not a poster. */}
          <Icon className="h-8 w-8 text-slate-400 dark:text-slate-600" />
        </div>
      )}
      <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
        {description}
      </p>
      {/* `Button`, not a hand-rolled `.btn btn-primary`: `.btn` is defined
          nowhere, and a second button implementation forks the design system. */}
      {action && actionLabel && <Button onClick={action}>{actionLabel}</Button>}
    </div>
  );
}
