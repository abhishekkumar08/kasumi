import { useState } from "react";
import { LogOut, Moon, Sun } from "lucide-react";

const useRipple = () => {
  const [ripples, setRipples] = useState([]);

  const createRipple = (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const newRipple = {
      x,
      y,
      size,
      id: Date.now(),
    };

    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  return { ripples, createRipple };
};

const getInitials = (name, email) => {
  if (name) {
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (
      parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  }
  if (email) {
    return email.charAt(0).toUpperCase();
  }
  return "?";
};

export function UserMenu({
  currentUser,
  onLogout,
  onThemeToggle,
  isDark,
  showTheme = true,
  additionalItems = [],
  className = "",
  iconColor = "from-primary-500 to-accent-500",
}) {
  const { ripples: themeRipples, createRipple: createThemeRipple } =
    useRipple();
  const { ripples: logoutRipples, createRipple: createLogoutRipple } =
    useRipple();

  return (
    <>
      <style>{`
        @keyframes ripple-animation {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
      <div
        className={`mt-auto border-t border-gray-200 dark:border-gray-700 pt-4 ${className}`}
      >
        <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
          {currentUser?.photoURL ? (
            <img
              src={currentUser.photoURL}
              alt={currentUser.displayName || "User"}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 flex-shrink-0"
            />
          ) : (
            <div
              className={`w-10 h-10 rounded-full bg-gradient-to-br ${iconColor} flex items-center justify-center flex-shrink-0`}
            >
              <span className="text-sm font-bold text-white">
                {getInitials(currentUser?.displayName, currentUser?.email)}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {currentUser?.displayName || currentUser?.email}
            </p>
            {currentUser?.displayName && (
              <p className="text-xs text-gray-500 dark:text-gray-300 truncate">
                {currentUser.email}
              </p>
            )}
          </div>
        </div>

        {additionalItems.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors mb-2"
          >
            <span className="flex items-center space-x-3">
              {item.icon && <item.icon className="w-5 h-5 flex-shrink-0" />}
              <span>{item.label}</span>
            </span>
            {item.value && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {item.value}
              </span>
            )}
          </button>
        ))}

        {showTheme && (
          <button
            onClick={(e) => {
              createThemeRipple(e);
              onThemeToggle();
            }}
            className="relative overflow-hidden w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors mb-2"
          >
            <span className="flex items-center space-x-3 relative z-10">
              {isDark ? (
                <Moon className="w-5 h-5 flex-shrink-0" />
              ) : (
                <Sun className="w-5 h-5 flex-shrink-0" />
              )}
              <span>Theme</span>
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 relative z-10">
              {isDark ? "Dark" : "Light"}
            </span>
            {themeRipples.map((ripple) => (
              <span
                key={ripple.id}
                style={{
                  position: "absolute",
                  left: ripple.x,
                  top: ripple.y,
                  width: ripple.size,
                  height: ripple.size,
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.4)",
                  transform: "scale(0)",
                  animation: "ripple-animation 600ms ease-out",
                  pointerEvents: "none",
                }}
              />
            ))}
          </button>
        )}

        <button
          onClick={(e) => {
            createLogoutRipple(e);
            onLogout();
          }}
          className="relative overflow-hidden w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0 relative z-10" />
          <span className="relative z-10">Logout</span>
          {logoutRipples.map((ripple) => (
            <span
              key={ripple.id}
              style={{
                position: "absolute",
                left: ripple.x,
                top: ripple.y,
                width: ripple.size,
                height: ripple.size,
                borderRadius: "50%",
                background: "rgba(239, 68, 68, 0.3)",
                transform: "scale(0)",
                animation: "ripple-animation 600ms ease-out",
                pointerEvents: "none",
              }}
            />
          ))}
        </button>
      </div>
    </>
  );
}
