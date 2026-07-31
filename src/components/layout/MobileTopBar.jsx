import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AppSwitcher } from "../AppSwitcher.jsx";

/**
 * The mobile counterpart to the desktop sidebar.
 *
 * `AppLayout` hides `.desktop-sidebar-shell` below 1024px, and everything that
 * lived inside it went with it: the logout control, the theme toggle and the app
 * switcher. The bottom bar only carries `navigation.slice(0, 5)`, so on a phone
 * seven of Expense Tracker's twelve pages had no route to them at all, and no
 * account could be signed out of — which is also why signing in as somebody else
 * was impossible.
 *
 * This restores all of it behind a menu button: the full navigation, not a
 * truncation, plus the account and appearance controls.
 */
export function MobileTopBar({
  appName,
  navigation = [],
  currentUser = null,
  onLogout = null,
  onThemeToggle = null,
  isDark = false,
  showAppSwitcher = true,
  glass = false,
}) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  // Route changes come from tapping a link inside the drawer, so the drawer
  // should get out of the way rather than sit over the page it just opened.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
        triggerRef.current?.focus();
      }
    };

    // Move focus into the drawer so a keyboard or screen-reader user is not left
    // behind on the page underneath, and stop that page scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  const isActive = (href) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);

  const accountName = currentUser?.displayName || currentUser?.email || "";

  return (
    <>
      <div
        className={`mobile-top-bar sticky top-0 z-40 border-b ${
          glass
            ? "glass-nav border-white/20 dark:border-white/10"
            : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <span className="from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 truncate bg-gradient-to-r bg-clip-text text-lg font-bold text-transparent">
            {appName}
          </span>
          <div className="flex flex-shrink-0 items-center gap-1">
            {onThemeToggle && (
              <button
                type="button"
                onClick={onThemeToggle}
                aria-label={
                  isDark ? "Switch to light theme" : "Switch to dark theme"
                }
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {isDark ? (
                  <Sun className="h-5 w-5" aria-hidden />
                ) : (
                  <Moon className="h-5 w-5" aria-hidden />
                )}
              </button>
            )}
            <button
              type="button"
              ref={triggerRef}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-black/50"
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${appName} menu`}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-[85%] max-w-xs flex-col overflow-y-auto bg-white shadow-xl outline-none dark:bg-gray-800"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Menu
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav aria-label={`${appName} navigation`} className="flex-1 p-3">
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const ItemIcon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                          active
                            ? "bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        }`}
                      >
                        {ItemIcon && (
                          <ItemIcon
                            className="h-5 w-5 flex-shrink-0"
                            aria-hidden
                          />
                        )}
                        <span className="truncate">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {showAppSwitcher && (
              <div className="border-t border-gray-200 p-3 dark:border-gray-700">
                <AppSwitcher className="w-full justify-start" showLabel />
              </div>
            )}

            {currentUser && onLogout && (
              <div className="border-t border-gray-200 p-3 dark:border-gray-700">
                {accountName && (
                  <p className="truncate px-3 pb-2 text-xs text-gray-500 dark:text-gray-400">
                    Signed in as {accountName}
                  </p>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
