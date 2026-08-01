import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export function Sidebar({
  appName,
  navigation,
  children,
  className = "",
  glass = false,
}) {
  const location = useLocation();
  const [ripples, setRipples] = useState([]);

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  // `ripples` is one array shared by every nav link, and every link's JSX
  // mapped over the whole array — so clicking one link fired the ripple
  // animation inside every other link too, at the same relative offset.
  // Tagging each ripple with the link it belongs to and filtering on render
  // scopes it back to the one link that was actually clicked.
  const createRipple = (href) => (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const newRipple = {
      href,
      x,
      y,
      size,
      id: `${href}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };

    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  return (
    <>
      <style>{`
        @media (max-width: 1023px) {
          .desktop-sidebar {
            display: none !important;
          }
        }
        @media (min-width: 1024px) {
          .desktop-sidebar {
            display: flex !important;
          }
        }
        @keyframes ripple-animation {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
      <nav
        className={`desktop-sidebar flex-col border-r overflow-y-auto ${glass ? "glass-nav border-white/20 dark:border-white/10 shadow-lg" : ""} ${className}`}
        style={
          glass
            ? {
                width: "256px",
                height: "100vh",
                position: "sticky",
                top: 0,
              }
            : {
                width: "256px",
                height: "100vh",
                position: "sticky",
                top: 0,
                backgroundColor: "rgb(var(--color-bg-secondary))",
                borderColor: "rgb(var(--color-border-default))",
                boxShadow:
                  "4px 0 6px -1px rgba(0, 0, 0, 0.1), 2px 0 4px -1px rgba(0, 0, 0, 0.06)",
              }
        }
      >
        <div className="p-6 flex flex-col h-full min-h-0">
          {/* The app wordmark, not the page title — each page renders its own
              h1. This used to be an h1 itself, so every page in an app using
              this sidebar had two competing h1s, breaking "jump to h1"
              navigation for screen reader users on nearly every screen. */}
          <p className="text-2xl font-bold mb-8 flex-shrink-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 bg-clip-text text-transparent">
            {appName}
          </p>

          <div className="flex flex-col space-y-2 flex-1 overflow-y-auto">
            {navigation.map((item) => {
              const ItemIcon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={createRipple(item.href)}
                  className={`relative overflow-hidden flex items-center space-x-3 px-4 py-3 rounded-lg transition-all flex-shrink-0 ${
                    active
                      ? "bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 font-medium shadow-sm"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <ItemIcon
                    className={`w-5 h-5 flex-shrink-0 relative z-10 ${
                      active
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  />
                  <span className="text-sm font-medium relative z-10">
                    {item.name}
                  </span>
                  {ripples
                    .filter((ripple) => ripple.href === item.href)
                    .map((ripple) => (
                      <span
                        key={ripple.id}
                        style={{
                          position: "absolute",
                          left: ripple.x,
                          top: ripple.y,
                          width: ripple.size,
                          height: ripple.size,
                          borderRadius: "50%",
                          background: active
                            ? "rgba(16, 185, 129, 0.3)"
                            : "rgba(255, 255, 255, 0.5)",
                          transform: "scale(0)",
                          animation: "ripple-animation 600ms ease-out",
                          pointerEvents: "none",
                        }}
                      />
                    ))}
                </Link>
              );
            })}
          </div>

          <div className="flex-shrink-0 mt-4">{children}</div>
        </div>
      </nav>
    </>
  );
}
