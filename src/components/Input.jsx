import { forwardRef } from "react";
import { cn } from "../utils/cn.js";
import { fieldClasses } from "./classes.js";
import { FormField } from "./FormField.jsx";

function makeField(Tag, extra = "") {
  return forwardRef(function Field(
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
  });
}

export const Input = makeField("input");
export const Select = makeField("select", "pr-10");
export const Textarea = makeField("textarea", "resize-y");
