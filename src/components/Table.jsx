import { COMPONENT_COPY } from "../constants/componentCopy.js";
import { cn } from "../utils/cn.js";

/** Wraps the table in a scroll container so wide data never widens the page. */
export function Table({ caption, children, className, containerClassName }) {
  return (
    <div
      className={cn(
        "overflow-x-auto rounded-card border border-line bg-surface",
        containerClassName
      )}
    >
      <table className={cn("w-full border-collapse text-body", className)}>
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children, className }) {
  return (
    <thead className={cn("bg-surface-subtle", className)}>{children}</thead>
  );
}

export function TableBody({ children, className }) {
  return (
    <tbody className={cn("divide-y divide-line", className)}>{children}</tbody>
  );
}

export function TableRow({
  children,
  interactive = false,
  className,
  ...props
}) {
  return (
    <tr
      className={cn(
        interactive &&
          "cursor-pointer transition-colors duration-fast hover:bg-surface-subtle",
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHeader({
  children,
  numeric = false,
  className,
  ...props
}) {
  return (
    <th
      scope="col"
      className={cn(
        "whitespace-nowrap border-b border-line px-4 py-3 text-caption font-semibold uppercase tracking-wide text-fg-muted",
        numeric ? "text-right" : "text-left",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

/** `numeric` right-aligns and uses tabular figures so amounts line up. */
export function TableCell({ children, numeric = false, className, ...props }) {
  return (
    <td
      className={cn(
        "px-4 py-3 text-fg",
        numeric && "text-right tabular-nums",
        className
      )}
      {...props}
    >
      {children}
    </td>
  );
}

export function TableEmpty({ colSpan, children = COMPONENT_COPY.NO_RESULTS }) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-4 py-section text-center text-fg-muted"
      >
        {children}
      </td>
    </tr>
  );
}
