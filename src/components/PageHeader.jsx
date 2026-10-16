import { cn } from "../utils/cn.js";

/**
 * The top of a page: `title` (the page's one h1), `subtitle`, and actions
 * as `children` on the right, wrapping under the title on narrow screens.
 * `back` (a BackLink) sits above the title on detail pages; `eyebrow` is a
 * small label above the title (the product name). `size="display"` and
 * `align="center"` make it a landing-page hero.
 * `variant="sticky"` pins it as a frosted band that content scrolls under,
 * for pages without app chrome of their own.
 *
 * @param {Parameters<typeof import("../index").PageHeader>[0]} props
 */
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  back,
  size = "headline",
  align = "start",
  children,
  variant = "inline",
  showShadow = true,
  className,
}) {
  const sticky = variant === "sticky";
  return (
    <header
      className={cn(
        sticky &&
          "material-overlay sticky top-0 z-sticky mb-6 border-b border-line",
        sticky && showShadow && "shadow-raised",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-4",
          align === "center"
            ? "flex-col justify-center text-center"
            : "justify-between",
          sticky && "px-gutter py-6 lg:px-gutter-lg"
        )}
      >
        <div className="min-w-0 flex-1">
          {back && <div className="mb-2">{back}</div>}
          {eyebrow && (
            <p className="mb-1 text-label text-fg-muted">{eyebrow}</p>
          )}
          <h1
            className={cn(
              size === "display" ? "text-display" : "text-headline",
              // The display family is the sans one unless an app sets
              // --mw-font-display (a brand face for page titles).
              "font-display text-fg"
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-body-lg text-fg-muted">{subtitle}</p>
          )}
        </div>
        {children && (
          // min-w-0 down the chain lets a wide control (a segmented
          // range picker) scroll inside its track on a phone instead of
          // pushing the page sideways.
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-3 [&>*]:min-w-0 [&>*]:max-w-full">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
