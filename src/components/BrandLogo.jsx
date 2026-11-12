"use client";

import { useState } from "react";
import { useBrand } from "../theme/useBrand.js";
import { cn } from "../utils/cn.js";

const imageSizes = { sm: "h-6", md: "h-8", lg: "h-10" };
const textSizes = { sm: "text-label", md: "text-title", lg: "text-title-lg" };

/**
 * The brand's logo for the active mode (from ThemeProvider `brand`, or `logo`),
 * falling back to its name as text when there is no logo or it fails to load.
 * Drops into any logo slot: AppLayout / Sidebar / MobileTopBar `logo`, TopNav `brand`.
 * `alt` defaults to the name; pass "" when the name is already shown beside it.
 *
 * @param {Parameters<typeof import("../index").BrandLogo>[0]} props
 */
export function BrandLogo({ name, logo, alt, size = "md", className }) {
  const brand = useBrand();
  const src = logo ?? brand.logo;
  const label = name ?? brand.name;
  const [failed, setFailed] = useState(/** @type {string | null} */ (null));

  if (src && failed !== src)
    return (
      <img
        src={src}
        alt={alt ?? label ?? ""}
        onError={() => setFailed(src)}
        className={cn(imageSizes[size], "w-auto max-w-[10rem] shrink-0 object-contain", className)}
      />
    );
  if (!label) return null;
  return (
    <span className={cn(textSizes[size], "min-w-0 truncate font-display text-fg", className)}>{label}</span>
  );
}
