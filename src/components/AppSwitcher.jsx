import { Grid3x3 } from "lucide-react";

function resolveHostAppsUrl() {
  if (typeof window === "undefined") return "/apps";

  const configuredHost = import.meta.env.VITE_HOST_APP_URL;
  if (configuredHost) {
    return new URL("/apps", configuredHost).toString();
  }

  const { protocol, hostname, port, origin } = window.location;
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") {
    if (port === "8080" || port === "3000" || port === "50401") {
      return `${origin}/apps`;
    }
    if (/^300[1-6]$/.test(port)) {
      return `${protocol}//${hostname}:3000/apps`;
    }
    return `${origin}/apps`;
  }

  return `${origin}/apps`;
}

export function AppSwitcher({ className = "", showLabel = false }) {
  const handleClick = () => {
    window.location.href = resolveHostAppsUrl();
  };

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${className}`}
      title="Switch to another app"
      aria-label="App Switcher"
    >
      <Grid3x3 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      {showLabel && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          App Switcher
        </span>
      )}
    </button>
  );
}
