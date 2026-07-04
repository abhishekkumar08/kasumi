import { Grid3x3 } from 'lucide-react';

export function AppSwitcher({ className = '' }) {
  const handleClick = () => {
    const hostUrl =
      import.meta.env.MODE === 'production' ? '/' : 'http://localhost:3000';
    window.location.href = `${hostUrl}/apps`;
  };

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${className}`}
      title="Switch to another app"
      aria-label="App Switcher"
    >
      <Grid3x3 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
    </button>
  );
}
