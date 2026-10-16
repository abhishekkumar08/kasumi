import { cn } from "../utils/cn.js";

/** @param {Parameters<typeof import("../index").PageHeader>[0]} props */
export function PageHeader({
  title,
  subtitle,
  children,
  showShadow = true,
  className,
}) {
  return (
    <header
      className={cn(
        "material-overlay sticky top-0 z-sticky mb-6 border-b border-line",
        showShadow && "shadow-raised",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 px-gutter py-6 lg:px-gutter-lg">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-headline text-fg">{title}</h1>
          {subtitle && (
            <p className="mt-1 truncate text-body text-fg-muted">{subtitle}</p>
          )}
        </div>
        {children && <div className="flex items-center gap-3">{children}</div>}
      </div>
    </header>
  );
}
