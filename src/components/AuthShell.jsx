import { ShieldCheck } from "lucide-react";

/**
 * Split-screen auth layout — a branded panel beside the form.
 *
 * This is the pattern every serious money product uses (Mercury, Ramp, Wise)
 * for one reason: a form floating alone in whitespace carries no signal, while
 * a panel that states what the product is and who it is for does the
 * trust-building the form cannot. The panel stays dark in both themes on
 * purpose — it is the brand surface, not a content surface, so it should not
 * invert underneath the user.
 *
 * All user-visible copy arrives as props so strings stay at the call site.
 */
export function AuthShell({
  appName,
  tagline,
  highlights,
  icon: Icon,
  assurance,
  children,
}) {
  return (
    <main className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Brand panel — hidden on small screens, where the form is the whole job */}
      <aside className="relative hidden w-[44%] max-w-xl flex-col justify-between overflow-hidden bg-slate-950 p-10 lg:flex">
        {/* One deliberate accent glow. Static: a moving gradient behind a login
            form reads as a landing page, not a bank. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl"
        />

        <div className="relative flex items-center gap-2.5">
          {Icon && (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-400/30">
              <Icon className="h-4.5 w-4.5 text-emerald-400" aria-hidden />
            </span>
          )}
          <span className="text-sm font-semibold tracking-tight text-white">
            {appName}
          </span>
        </div>

        <div className="relative">
          <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight text-white">
            {tagline}
          </h2>
          {highlights?.length > 0 && (
            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">
                      {item.label}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {assurance && (
          <p className="relative flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            {assurance}
          </p>
        )}
      </aside>

      {/* Form side */}
      <div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </main>
  );
}
