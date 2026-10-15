import { cn } from "../utils/cn.js";

export const isActivePath = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/** One look for a navigation row, shared by the sidebar and the mobile drawer. */
export const navItemClasses = (active) =>
  cn(
    "flex min-h-10 items-center gap-3 rounded-control px-3 py-2 text-label transition-colors duration-fast focus-ring",
    active
      ? "bg-accent-subtle text-fg"
      : "text-fg-muted hover:bg-surface-muted hover:text-fg"
  );

/** Frosted bar for apps that opt into the glass look. */
export const chromeClasses = (glass) =>
  glass
    ? "border-line bg-surface/85 backdrop-blur-xl"
    : "border-line bg-surface";
