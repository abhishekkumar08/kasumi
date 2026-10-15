import { forwardRef } from "react";
import { buttonClasses } from "./classes.js";
import { Spinner } from "./Spinner.jsx";

export const Button = forwardRef(function Button(
  {
    children,
    variant,
    size,
    className,
    disabled = false,
    loading = false,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      className={buttonClasses({ variant, size, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size="sm" className="text-current" />}
      {children}
    </button>
  );
});
