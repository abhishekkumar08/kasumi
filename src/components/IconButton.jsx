import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { buttonClasses } from "./classes.js";

const sizes = { sm: "h-9 w-9", md: "h-10 w-10", lg: "h-12 w-12" };
const iconSizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" };

/** A button that is only an icon. `label` is required — it is the accessible name. */
/** @type {typeof import("../index").IconButton} */
export const IconButton = forwardRef(function IconButton(
  {
    icon: Icon,
    label,
    variant = "ghost",
    size = "md",
    className,
    type = "button",
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        buttonClasses({ variant, size: "icon" }),
        sizes[size] ?? sizes.md,
        className
      )}
      {...props}
    >
      <Icon aria-hidden="true" className={iconSizes[size] ?? iconSizes.md} />
    </button>
  );
});
