import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { COMPONENT_COPY } from "../constants/componentCopy.js";
import { cn } from "../utils/cn.js";
import { IconButton } from "./IconButton.jsx";
import { Popover } from "./Popover.jsx";

/**
 * An actions menu ("…"). WAI-ARIA menu button: focus moves into the menu on
 * open, arrow keys and Home/End move between items, Enter picks, Escape
 * closes back to the trigger. `items`: [{ label, onSelect, icon, tone:
 * "danger", disabled }]. An item with `href` (or `as` + `to`, e.g. a router
 * Link) is a link, so it opens in a new tab and shows its URL. Defaults to a
 * "More actions" icon trigger.
 *
 * @param {Parameters<typeof import("../index").Menu>[0]} props
 */
export function Menu({
  items,
  label = COMPONENT_COPY.MORE_ACTIONS,
  trigger,
  align = "end",
  className,
}) {
  const [open, setOpen] = useState(false);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (open) itemRefs.current.find((node) => node && !node.disabled)?.focus();
  }, [open]);

  const onKeyDown = (event) => {
    const enabled = itemRefs.current.filter((node) => node && !node.disabled);
    const index = enabled.indexOf(document.activeElement);
    const moves = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: enabled.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    enabled[(moves[event.key] + enabled.length) % enabled.length]?.focus();
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      align={align}
      popupRole="menu"
      label={label}
      className={className}
      trigger={
        trigger ?? (
          <IconButton
            icon={MoreHorizontal}
            label={label}
            variant="ghost"
            size="sm"
          />
        )
      }
    >
      <div onKeyDown={onKeyDown}>
        {items.map(
          (
            { label: text, onSelect, icon: Icon, tone, disabled, as, href, to },
            i
          ) => {
            const Item = as ?? (href ? "a" : "button");
            return (
              <Item
                key={text}
                ref={(node) => {
                  itemRefs.current[i] = node;
                }}
                {...(Item === "button"
                  ? { type: "button", disabled }
                  : { href, to })}
                role="menuitem"
                tabIndex={-1}
                onClick={() => {
                  setOpen(false);
                  onSelect?.();
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded-control px-3 py-2 text-left text-label transition-colors duration-fast focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
                  tone === "danger"
                    ? "text-error-fg hover:bg-error-subtle focus:bg-error-subtle"
                    : "text-fg hover:bg-surface-muted focus:bg-surface-muted"
                )}
              >
                {Icon && (
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                )}
                {text}
              </Item>
            );
          }
        )}
      </div>
    </Popover>
  );
}
