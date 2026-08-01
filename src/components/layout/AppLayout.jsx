import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "../../theme";
import { Sidebar } from "../Sidebar.jsx";
import { BottomBar } from "./BottomBar.jsx";
import { MobileTopBar } from "./MobileTopBar.jsx";
import { UserMenu } from "../UserMenu.jsx";
import { AppSwitcher } from "../AppSwitcher.jsx";
import { SupportChatbot } from "../SupportChatbot.jsx";

const appAvatarColors = {
  "expense-tracker": "from-emerald-600 to-teal-600",
  "fuel-tracker": "from-teal-600 to-cyan-600",
  "split-pay": "from-emerald-600 to-teal-600",
};

export function AppLayout({
  appName,
  appKey,
  navigation,
  children,
  className = "",
  showAppSwitcher = true,
  customTopBar = null,
  customBottomBar = null,
  currentUser = null,
  onLogout = null,
  glassNav = false,
}) {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  // The bottom bar has room for five destinations. Everything beyond them —
  // seven of Expense Tracker's twelve pages — is reached from the mobile menu,
  // which carries the full list rather than a truncation of it.
  const bottomNavItems = navigation.slice(0, 5).map((item) => ({
    name: item.name,
    href: item.href,
    icon: item.icon,
  }));

  /**
   * Every route in every app shared one static `<title>` from index.html, so
   * browser history, bookmarks and tab lists all read "MoneyWise Expenses" no
   * matter where you were, and a screen reader announced the same thing on every
   * navigation. Name the current destination instead.
   */
  useEffect(() => {
    const active = navigation.find((item) =>
      item.href === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.href)
    );
    document.title = active ? `${active.name} · ${appName}` : appName;
  }, [location.pathname, navigation, appName]);
  return (
    <div
      className={`min-h-screen ${className || "bg-gray-50 dark:bg-gray-900"}`}
    >
      <style>{`
        @media (min-width: 1024px) {
          .mobile-top-bar {
            display: none !important;
          }
        }
        @media (max-width: 1023px) {
          .mobile-top-bar {
            display: block !important;
          }
          .desktop-top-bar {
            display: none !important;
          }
          .desktop-sidebar-shell {
            display: none !important;
          }
          .app-layout-main {
            margin-left: 0;
            padding-bottom: 5rem;
          }
        }
        @media (min-width: 1024px) {
          .desktop-top-bar {
            display: block !important;
          }
          .desktop-sidebar-shell {
            display: block !important;
            position: fixed;
            inset: 0 auto 0 0;
            width: 256px;
            z-index: 50;
          }
          .app-layout-main {
            margin-left: 256px;
            padding-bottom: 0;
          }
        }
      `}</style>
      {/*
        The sidebar and mobile menu come before the content in tab order, so
        without this a keyboard user tabbed through up to twelve navigation links
        on every single page before reaching anything on it. Visible only when
        focused, which is the point.
      */}
      <a
        href="#main-content"
        className="focus:bg-primary-600 sr-only rounded-lg px-4 py-2 font-medium text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70]"
      >
        Skip to main content
      </a>
      {/* Desktop Layout */}
      <div className="flex min-w-0">
        {/* Sidebar - hidden on mobile */}
        <div className="desktop-sidebar-shell">
          <Sidebar appName={appName} navigation={navigation} glass={glassNav}>
            {currentUser && onLogout && (
              <UserMenu
                currentUser={currentUser}
                onLogout={onLogout}
                onThemeToggle={toggleTheme}
                isDark={isDark}
                showTheme={true}
                iconColor={
                  appAvatarColors[appKey] || "from-emerald-600 to-teal-600"
                }
              />
            )}
            {showAppSwitcher && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <AppSwitcher className="w-full justify-start mb-4" showLabel />
              </div>
            )}
          </Sidebar>
        </div>
        {/* Main Content */}
        <main className="app-layout-main min-w-0 flex-1">
          {/* Mobile Top Bar - the sidebar is hidden below 1024px, so this is the
              only route to the full navigation, the account controls and the app
              switcher on a phone. */}
          <MobileTopBar
            appName={appName}
            navigation={navigation}
            currentUser={currentUser}
            onLogout={onLogout}
            onThemeToggle={toggleTheme}
            isDark={isDark}
            showAppSwitcher={showAppSwitcher}
            glass={glassNav}
          />
          {/* Desktop Top Bar - completely hidden on mobile. No default: an
              app-name-only bar duplicates the sidebar's own wordmark with
              no added function. Pass customTopBar to opt in to a real one. */}
          {customTopBar && (
            <div className="desktop-top-bar hidden lg:block">
              {customTopBar}
            </div>
          )}
          <div
            id="main-content"
            tabIndex={-1}
            className="p-4 lg:p-6 pt-4 lg:pt-6"
          >
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      {customBottomBar || (
        <div className="lg:hidden">
          <BottomBar
            navigation={bottomNavItems}
            appKey={appKey}
            glass={glassNav}
          />
        </div>
      )}
      <SupportChatbot appName={appName} currentUser={currentUser} />
    </div>
  );
}
