import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../theme/useTheme.js";

/**
 * Explicit light/dark choice for a profile or settings page.
 *
 * A segmented control rather than the sidebar's toggle: on a settings surface
 * the user should see which mode is active and pick one directly, instead of
 * flipping a switch and inferring the result. Both themes are first-class
 * here — neither is "the default" visually.
 *
 * Copy arrives as props so user-visible strings stay at the call site.
 */
export function ThemeChoice({ title, description, lightLabel, darkLabel }) {
  const { theme, setTheme } = useTheme();

  const options = [
    { value: "light", label: lightLabel, Icon: Sun },
    { value: "dark", label: darkLabel, Icon: Moon },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
          <Monitor
            className="h-4 w-4 text-slate-600 dark:text-slate-300"
            aria-hidden
          />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {title}
          </h3>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label={title}
        className="grid grid-cols-2 gap-2"
      >
        {options.map(({ value, label, Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(value)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-white dark:focus-visible:ring-offset-slate-900 ${
                active
                  ? "border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
