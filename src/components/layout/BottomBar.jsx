import { Link, useLocation } from "react-router-dom";

export function BottomBar({
  navigation,
  appKey,
  className = "",
  glass = false,
}) {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  // Get app-specific colors
  const appColors = {
    "expense-tracker": {
      active: "text-emerald-600 dark:text-emerald-400",
      inactive: "text-gray-500 dark:text-gray-400",
    },
    "fuel-tracker": {
      active: "text-blue-600 dark:text-blue-400",
      inactive: "text-gray-500 dark:text-gray-400",
    },
    "split-pay": {
      active: "text-emerald-600 dark:text-emerald-400",
      inactive: "text-gray-500 dark:text-gray-400",
    },
    host: {
      active: "text-gray-600 dark:text-gray-400",
      inactive: "text-gray-500 dark:text-gray-400",
    },
  };

  const colors = appColors[appKey] || appColors.host;

  return (
    <>
      <style>
        {`
          @media (min-width: 1024px) {
            .bottom-bar-mobile {
              display: none !important;
            }
          }
        `}
      </style>
      <nav
        className={`bottom-bar-mobile border-t ${glass ? "glass-nav border-white/20 dark:border-white/10" : ""} ${className}`}
        style={
          glass
            ? {
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 50,
              }
            : {
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                backgroundColor: "rgb(var(--color-bg-secondary))",
                borderColor: "rgb(var(--color-border-default))",
                boxShadow:
                  "0 -4px 6px -1px rgba(0, 0, 0, 0.1), 0 -2px 4px -1px rgba(0, 0, 0, 0.06)",
              }
        }
      >
        <div className="flex items-center justify-around h-16 px-1">
          {navigation.map((item) => {
            const ItemIcon = item.icon;
            const active = isActive(item.href);

            if (item.onClick) {
              return (
                <button
                  key={item.name}
                  onClick={item.onClick}
                  className="flex flex-col items-center justify-center flex-1 py-1.5 transition-colors rounded-lg min-w-0 gap-0.5"
                >
                  <ItemIcon className="w-5 h-5 flex-shrink-0 text-gray-500 dark:text-gray-400" />
                  <span
                    className="truncate font-normal"
                    style={{ color: "rgb(107, 114, 128)", fontSize: "14px" }}
                  >
                    {item.name}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.href}
                className="flex flex-col items-center justify-center flex-1 py-1.5 transition-colors rounded-lg min-w-0 gap-0.5"
              >
                <ItemIcon
                  className={`w-5 h-5 flex-shrink-0 ${
                    active ? colors.active : colors.inactive
                  }`}
                />
                <span
                  className={`truncate ${
                    active ? "font-semibold" : "font-normal"
                  }`}
                  style={
                    active
                      ? {
                          color:
                            appKey === "expense-tracker"
                              ? "rgb(5, 150, 105)"
                              : appKey === "fuel-tracker"
                                ? "rgb(59, 130, 246)"
                                : appKey === "split-pay"
                                  ? "rgb(16, 185, 129)"
                                  : "rgb(75, 85, 99)",
                          fontSize: "14px",
                        }
                      : { color: "rgb(107, 114, 128)", fontSize: "14px" }
                  }
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
