import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { aligns, gaps, justifies } from "./layoutClasses.js";

/**
 * Children side by side with an even gap, wrapping onto the next line when
 * the room runs out (`wrap={false}` keeps one line). Centered on the cross
 * axis unless `align` says otherwise; `justify` spreads them along the row.
 *
 * @type {typeof import("../index").Row}
 */
export const Row = forwardRef(
  /** @param {any} props */
  function Row(
    { as: Tag = "div", gap = 2, align = "center", justify, wrap = true, className, ...props },
    ref
  ) {
    return (
      <Tag
        ref={ref}
        className={cn(
          "flex",
          wrap && "flex-wrap",
          gaps[gap],
          aligns[align],
          justify && justifies[justify],
          className
        )}
        {...props}
      />
    );
  }
);
