import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContext.js";

export const ThemeProvider = ({
  children,
  defaultTheme = "light",
  storageKey = "kasumi-theme",
}) => {
  const [theme, setThemeState] = useState(defaultTheme);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored && (stored === "light" || stored === "dark")) {
      setThemeState(stored);
    }
  }, [storageKey]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("kasumi-theme-light", "kasumi-theme-dark");
    root.classList.remove("light", "dark");
    root.classList.add(`kasumi-theme-${theme}`);
    root.classList.add(theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    if (newTheme === "light" || newTheme === "dark") {
      setThemeState(newTheme);
      localStorage.setItem(storageKey, newTheme);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, isDark: theme === "dark", setTheme, toggleTheme }}
    >
      <div className={`kasumi-theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};
