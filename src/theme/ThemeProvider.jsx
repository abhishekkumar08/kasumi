import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContext.js";

const MATERIALS = ["glass", "solid"];

/** @param {string} key @returns {"glass" | "solid" | null} */
const readStoredMaterial = (key) => {
  try {
    const stored = localStorage.getItem(key);
    return stored === "glass" || stored === "solid" ? stored : null;
  } catch {
    return null;
  }
};

/** @param {Parameters<typeof import("../index").ThemeProvider>[0]} props */
export const ThemeProvider = ({
  children,
  defaultTheme = "light",
  defaultMaterial = "glass",
  storageKey = "kasumi-theme",
}) => {
  const materialKey = `${storageKey}-material`;
  const [theme, setThemeState] = useState(defaultTheme);
  // Read synchronously: an effect would paint one solid frame before glass.
  const [material, setMaterialState] = useState(
    /** @returns {"glass" | "solid"} */
    () => readStoredMaterial(materialKey) ?? defaultMaterial
  );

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

  useEffect(() => {
    document.documentElement.classList.toggle("glass", material === "glass");
  }, [material]);

  const setMaterial = (newMaterial) => {
    if (!MATERIALS.includes(newMaterial)) return;
    setMaterialState(newMaterial);
    localStorage.setItem(materialKey, newMaterial);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        setTheme,
        toggleTheme,
        material,
        setMaterial,
      }}
    >
      <div className={`kasumi-theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};
