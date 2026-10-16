import { cn } from "../utils/cn.js";
import { Badge } from "./Badge.jsx";

/**
 * The heading over a group of cards or rows. `count` sits beside the title;
 * `action` goes on the right (a "See all" link, a filter, a button).
 *
 * @param {Parameters<typeof import("../index").SectionHeader>[0]} props
 */
export function SectionHeader({
  title,
  count,
  description,
  action,
  as: Tag = "h2",
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-4 gap-y-2",
        className
      )}
    >
      <div className="min-w-0">
        <Tag className="flex items-center gap-2 text-title text-fg">
          {title}
          {count !== undefined && <Badge size="count">{count}</Badge>}
        </Tag>
        {description && (
          <p className="mt-1 text-body text-fg-muted">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
