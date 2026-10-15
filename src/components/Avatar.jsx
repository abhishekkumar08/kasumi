import { useState } from "react";
import { cn } from "../utils/cn.js";

const sizes = {
  sm: "h-8 w-8 text-caption",
  md: "h-10 w-10 text-label",
  lg: "h-12 w-12 text-body-lg",
};

const initials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

/** Photo when there is one and it loads; initials otherwise. */
/** @param {Parameters<typeof import("../index").Avatar>[0]} props */
export function Avatar({ name, src, size = "md", className }) {
  const [failed, setFailed] = useState(false);
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-pill bg-surface-muted font-semibold text-fg-muted",
    sizes[size] ?? sizes.md,
    className
  );

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className={cn(classes, "object-cover")}
      />
    );
  }
  return (
    <span role="img" aria-label={name} className={classes}>
      {initials(name)}
    </span>
  );
}
