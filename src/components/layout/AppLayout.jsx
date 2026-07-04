import { useTheme } from '../../theme';
import { Sidebar } from '../Sidebar.jsx';
import { TopBar } from './TopBar.jsx';
import { BottomBar } from './BottomBar.jsx';
import { UserMenu } from '../UserMenu.jsx';
import { AppSwitcher } from '../AppSwitcher.jsx';

export function AppLayout({
  appName,
  appKey,
  navigation,
  children,
  className = '',
  showAppSwitcher = true,
  customTopBar = null,
  customBottomBar = null,
  currentUser = null,
  onLogout = null,
  glassNav = false,
}) {
  const { isDark, toggleTheme } = useTheme();
  // Create bottom navigation items (first 5 items)
  const bottomNavItems = navigation.slice(0, 5).map((item) => ({
    name: item.name,
    href: item.href,
    icon: item.icon,
  }));
  return (
    <div
      className={`min-h-screen ${className || 'bg-gray-50 dark:bg-gray-900'}`}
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
        }
        @media (min-width: 1024px) {
          .desktop-top-bar {
            display: block !important;
          }
        }
      `}</style>
      {/* Desktop Layout */}
      <div className="flex">
        {/* Sidebar - hidden on mobile */}
        <div className="desktop-sidebar hidden lg:block">
          <Sidebar appName={appName} navigation={navigation} glass={glassNav}>
            {currentUser && onLogout && (
              <UserMenu
                currentUser={currentUser}
                onLogout={onLogout}
                onThemeToggle={toggleTheme}
                isDark={isDark}
                showTheme={true}
                iconColor={`from-${appKey}-500 to-${appKey}-600`}
              />
            )}
            {showAppSwitcher && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <AppSwitcher className="w-full justify-center mb-4" />
              </div>
            )}
          </Sidebar>
        </div>
        {/* Main Content */}
        <main className="flex-1 lg:ml-64 pb-20 lg:pb-0">
          {/* Desktop Top Bar - completely hidden on mobile */}
          <div className="desktop-top-bar hidden lg:block">
            {customTopBar || (
              <TopBar appName={appName} appKey={appKey} glass={glassNav} />
            )}
          </div>
          <div className="p-4 lg:p-6 pt-4 lg:pt-6">{children}</div>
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
    </div>
  );
}
