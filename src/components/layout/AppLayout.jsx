"use client";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { COMPONENT_COPY } from "../../constants/componentCopy.js";
import { useTheme } from "../../theme";
import { cn } from "../../utils/cn.js";
import { AppSwitcher } from "../AppSwitcher.jsx";
import { isActivePath } from "../navStyles.js";
import { Sidebar } from "../Sidebar.jsx";
import { SupportChatbot } from "../SupportChatbot.jsx";
import { UserMenu } from "../UserMenu.jsx";
import { BottomBar } from "./BottomBar.jsx";
import { MobileTopBar } from "./MobileTopBar.jsx";

/** @param {Parameters<typeof import("../../index").AppLayout>[0]} props */
export function AppLayout({
  appName,
  navigation,
  children,
  className,
  showAppSwitcher = true,
  customTopBar = null,
  customBottomBar = null,
  currentUser = null,
  onLogout = null,
}) {
  const { isDark, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  // The bottom bar has room for five destinations. Everything beyond them is
  // reached from the mobile menu, which carries the full list.
  const bottomNavItems = navigation.slice(0, 5);

  // Every route used to share one static <title>, so history, bookmarks and
  // screen readers heard the same name on every navigation.
  useEffect(() => {
    const active = navigation.find((item) => isActivePath(pathname, item.href));
    document.title = active ? `${active.name} · ${appName}` : appName;
  }, [pathname, navigation, appName]);

  return (
    <div className={cn("material-canvas min-h-screen", className)}>
      {/* The sidebar comes before the content in tab order; without this a
          keyboard user tabs through every nav link on every page first. */}
      <a
        href="#main-content"
        className="sr-only rounded-control bg-accent px-4 py-2 text-label text-fg-on-accent focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-skip"
      >
        {COMPONENT_COPY.SKIP_TO_CONTENT}
      </a>

      <div className="fixed inset-y-0 left-0 z-sticky hidden w-64 lg:block">
        <Sidebar appName={appName} navigation={navigation}>
          {currentUser && onLogout && (
            <UserMenu
              currentUser={currentUser}
              onLogout={onLogout}
              onThemeToggle={toggleTheme}
              isDark={isDark}
            />
          )}
          {showAppSwitcher && (
            <div className="mt-4 border-t border-line pt-4">
              <AppSwitcher className="w-full justify-start" showLabel />
            </div>
          )}
        </Sidebar>
      </div>

      <main className="min-w-0 pb-20 lg:ml-64 lg:pb-0">
        {/* Below 1024px the sidebar is hidden, so this is the only route to
            the full navigation, account controls and app switcher. */}
        <MobileTopBar
          appName={appName}
          navigation={navigation}
          currentUser={currentUser}
          onLogout={onLogout}
          onThemeToggle={toggleTheme}
          isDark={isDark}
          showAppSwitcher={showAppSwitcher}
        />
        {/* No default desktop top bar: an app-name-only bar duplicates the
            sidebar's wordmark. Pass customTopBar to opt in to a real one. */}
        {customTopBar && <div className="hidden lg:block">{customTopBar}</div>}
        <div id="main-content" tabIndex={-1} className="p-4 lg:p-6">
          {children}
        </div>
      </main>

      {customBottomBar || (
        <div className="lg:hidden">
          <BottomBar
            navigation={bottomNavItems}
            label={COMPONENT_COPY.NAVIGATION(appName)}
          />
        </div>
      )}
      <SupportChatbot appName={appName} currentUser={currentUser} />
    </div>
  );
}
