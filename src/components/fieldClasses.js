/** Text field class recipe: Input, Select, Textarea, SelectMenu, CredentialsForm. */
import { cn } from "../utils/cn.js";

export const fieldClasses = (invalid, warning = false) =>
  cn(
    "w-full rounded-control border bg-surface px-control-x py-control-y text-body text-fg shadow-control",
    "placeholder:text-fg-subtle transition-colors duration-fast ease-standard",
    "focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
    invalid
      ? "border-error-emphasis focus:ring-error-emphasis/30"
      : warning
        ? "border-warning-emphasis focus:ring-warning-emphasis/30"
        : "border-line-control focus:border-focus focus:ring-focus/30"
  );
