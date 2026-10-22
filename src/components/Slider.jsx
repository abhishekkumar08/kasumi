import { useId } from "react";
import { cn } from "../utils/cn.js";

/**
 * A value picked by dragging along a track: opacity, size, roughness. The
 * current value shows beside the label (`format` shapes it, e.g. "40%").
 * Arrow keys step, Page Up/Down jump, Home/End go to the ends (native range).
 *
 * @param {Parameters<typeof import("../index").Slider>[0]} props
 */
export function Slider({ label, value = 0, min = 0, max = 100, step = 1, onChange, format, disabled, className }) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-caption font-medium text-fg-muted">
          {label}
        </label>
        <output htmlFor={id} className="text-caption tabular-nums text-fg">
          {format ? format(value) : value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange?.(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-[rgb(var(--mw-accent))] disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  );
}
