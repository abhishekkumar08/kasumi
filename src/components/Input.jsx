import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { fieldClasses } from "./classes.js";
import { FormField } from "./FormField.jsx";

function makeField(Tag, extra = "") {
  // Typed at each export below; the shared body takes the union of their props.
  return forwardRef(
    /** @param {any} props */ function Field(
      {
        id,
        label,
        error,
        hint,
        required,
        className,
        containerClassName,
        children,
        ...props
      },
      ref
    ) {
      return (
        <FormField
          id={id}
          label={label}
          hint={hint}
          error={error}
          required={required}
          className={containerClassName}
        >
          {(fieldProps) => (
            <Tag
              ref={ref}
              className={cn(fieldClasses(Boolean(error)), extra, className)}
              {...fieldProps}
              {...props}
            >
              {children}
            </Tag>
          )}
        </FormField>
      );
    }
  );
}

/** @type {typeof import("../index").Input} */
export const Input = makeField("input");
/** @type {typeof import("../index").Select} */
export const Select = makeField("select", "pr-10");
/** @type {typeof import("../index").Textarea} */
export const Textarea = makeField("textarea", "resize-y");
