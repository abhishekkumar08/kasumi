import { cn } from "../utils/cn.js";

/** One look for a segmented track and its segments: Tabs, SegmentedControl. */
export const segmentTrackClasses =
  "flex max-w-full gap-1 overflow-x-auto rounded-control border border-line-control bg-surface-muted p-1 shadow-control sm:inline-flex";

export const segmentClasses = (selected) =>
  cn(
    // Phones: the options share the track's full width and a long label
    // wraps, rather than the last option scrolling out of sight.
    "inline-flex flex-1 items-center justify-center gap-2 text-center sm:flex-none sm:whitespace-nowrap rounded-[calc(theme(borderRadius.control)-0.25rem)] px-3 py-1.5 text-label transition-colors duration-fast focus-ring disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4",
    selected
      ? "bg-surface text-fg shadow-raised"
      : "text-fg-muted hover:text-fg"
  );
