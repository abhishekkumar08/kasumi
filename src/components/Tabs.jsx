import { useId, useRef, useState } from "react";
import { cn } from "../utils/cn.js";

/**
 * WAI-ARIA tabs: one tab stop for the whole list, arrow keys and Home/End to
 * move. Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
 */
/** @param {Parameters<typeof import("../index").Tabs>[0]} props */
export function Tabs({ tabs, value, defaultValue, onChange, className }) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue ?? tabs[0]?.id);
  const active = value ?? internal;
  const refs = useRef({});

  const select = (id) => {
    if (value === undefined) setInternal(id);
    onChange?.(id);
  };

  const onKeyDown = (event) => {
    const enabled = tabs.filter((tab) => !tab.disabled);
    const index = enabled.findIndex((tab) => tab.id === active);
    const moves = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: enabled.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = enabled[(moves[event.key] + enabled.length) % enabled.length];
    select(next.id);
    refs.current[next.id]?.focus();
  };

  const current = tabs.find((tab) => tab.id === active);

  return (
    <div className={className}>
      <div
        role="tablist"
        onKeyDown={onKeyDown}
        className="flex max-w-full gap-1 overflow-x-auto rounded-control border border-line bg-surface-muted p-1 shadow-control sm:inline-flex"
      >
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                refs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              className={cn(
                "whitespace-nowrap rounded-[calc(theme(borderRadius.control)-0.25rem)] px-3 py-1.5 text-label transition-colors duration-fast focus-ring disabled:opacity-50",
                selected
                  ? "bg-surface text-fg shadow-raised"
                  : "text-fg-muted hover:text-fg"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {current && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${current.id}`}
          aria-labelledby={`${baseId}-tab-${current.id}`}
          tabIndex={0}
          className="pt-stack focus-ring"
        >
          {current.content}
        </div>
      )}
    </div>
  );
}
