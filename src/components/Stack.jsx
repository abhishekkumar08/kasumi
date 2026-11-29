import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { aligns, gaps } from "./layoutClasses.js";

/**
 * Children one under the other with an even gap. `gap` is the spacing scale
 * (1 = 4px, 2 = 8, 3 = 12, 4 = 16, 6 = 24, 8 = 32); `align` sets the cross
 * axis and is stretch when left out.
 *
 * @type {typeof import("../index").Stack}
 */
export const Stack = forwardRef(
  /** @param {any} props */
  function Stack({ as: Tag = "div", gap = 4, align, className, ...props }, ref) {
    return (
      <Tag
        ref={ref}
        className={cn("flex flex-col", gaps[gap], align && aligns[align], className)}
        {...props}
      />
    );
  }
);
