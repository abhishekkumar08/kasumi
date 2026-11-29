import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { columnClasses, gaps } from "./layoutClasses.js";

/**
 * An equal-column grid. `cols` is a number (that many columns at every
 * width) or per breakpoint: `{ base: 1, sm: 2, lg: 4 }`. With no `cols` it is
 * one column, so children stack until you ask for more.
 *
 * @type {typeof import("../index").Grid}
 */
export const Grid = forwardRef(
  /** @param {any} props */
  function Grid({ as: Tag = "div", gap = 4, cols, className, ...props }, ref) {
    return (
      <Tag
        ref={ref}
        className={cn("grid", gaps[gap], columnClasses(cols), className)}
        {...props}
      />
    );
  }
);
