"use client";

import { useState, useEffect, useInsertionEffect, useMemo } from "react";
import { ThemeContext } from "./ThemeContext.js";
import { isPalette, paletteModes } from "./paletteModes.js";
import { loadPalette } from "./loadPalette.js";
import { brandPalettes, brandPalettesCss } from "./brand.js";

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

/** @param {string} key @returns {string | null} */
const readStoredPalette = (key) => {
  try {
    const stored = localStorage.getItem(key);
    return isPalette(stored) ? stored : null;
  } catch {
    return null;
  }
};

/** @param {keyof typeof paletteModes} id */
const paletteMode = (id) => /** @type {"light" | "dark"} */ (paletteModes[id]);

/** @param {Parameters<typeof import("../index").ThemeProvider>[0]} props */
export const ThemeProvider = ({
  children,
  defaultTheme = "light",
  defaultMaterial = "glass",
  defaultPalette = null,
  storageKey = "kasumi-theme",
  brand = null,
}) => {
  const materialKey = `${storageKey}-material`;
  const paletteKey = `${storageKey}-palette`;
  // Read synchronously: an effect would paint one frame in the wrong colours.
  const [palette, setPaletteState] = useState(
    /** @returns {string | null} */
    () => readStoredPalette(paletteKey) ?? (isPalette(defaultPalette) ? defaultPalette : null)
  );
  const [theme, setThemeState] = useState(
    /** @returns {"light" | "dark"} */
    () => (isPalette(palette) ? paletteMode(palette) : defaultTheme)
  );
  const [material, setMaterialState] = useState(
    /** @returns {"glass" | "solid"} */
    () => readStoredMaterial(materialKey) ?? defaultMaterial
  );

  useEffect(() => {
    // A palette fixes the mode; a stored light/dark only applies without one.
    if (palette) return;
    const stored = localStorage.getItem(storageKey);
    if (stored && (stored === "light" || stored === "dark")) {
      setThemeState(stored);
    }
  }, [storageKey, palette]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("kasumi-theme-light", "kasumi-theme-dark");
    root.classList.remove("light", "dark");
    root.classList.add(`kasumi-theme-${theme}`);
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (palette) root.setAttribute("data-palette", palette);
    else root.removeAttribute("data-palette");
  }, [palette]);

  const setTheme = (newTheme) => {
    if (newTheme === "light" || newTheme === "dark") {
      // Choosing light or dark leaves any palette: the mode's own colours apply.
      setPaletteState(null);
      localStorage.removeItem(paletteKey);
      setThemeState(newTheme);
      localStorage.setItem(storageKey, newTheme);
    }
  };

  /** @param {string | null} id */
  const setPalette = (id) => {
    if (id === null) {
      setPaletteState(null);
      localStorage.removeItem(paletteKey);
      return;
    }
    if (!isPalette(id)) return;
    setPaletteState(id);
    localStorage.setItem(paletteKey, id);
    setThemeState(paletteMode(id));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("glass", material === "glass");
  }, [material]);

  const setMaterial = (newMaterial) => {
    if (!MATERIALS.includes(newMaterial)) return;
    setMaterialState(newMaterial);
    localStorage.setItem(materialKey, newMaterial);
  };

  // A brand recolours the accent roles through one <style> in <head>, swapped
  // in an insertion effect: before layout and paint, so a change never flashes.
  const accent = brand?.accent ?? null;
  // A brand over a named palette needs that one palette's data, loaded on demand;
  // until it arrives the palette shows its own accent. Without a palette it is sync.
  const [loaded, setLoaded] = useState(null);
  useEffect(() => {
    if (!accent || !isPalette(palette)) return undefined;
    let current = true;
    loadPalette(palette).then((data) => {
      if (current) setLoaded({ id: palette, data });
    });
    return () => {
      current = false;
    };
  }, [accent, palette]);
  const paletteData = loaded?.id === palette ? loaded.data : null;
  const byMode = useMemo(() => {
    if (!palette) return brandPalettes({ accent });
    return paletteData ? brandPalettes({ accent, palette, paletteData }) : null;
  }, [accent, palette, paletteData]);
  const css = useMemo(() => brandPalettesCss(byMode), [byMode]);
  useInsertionEffect(() => {
    if (!css) return undefined;
    const style = document.createElement("style");
    style.setAttribute("data-kasumi-brand", "");
    style.textContent = css;
    document.head.appendChild(style);
    return () => style.remove();
  }, [css]);

  const logoLight = brand?.logoLight ?? null;
  const logoDark = brand?.logoDark ?? null;
  const name = brand?.name ?? null;
  const hasBrand = Boolean(brand);
  const brandValue = useMemo(() => {
    if (!hasBrand) return null;
    const colors = byMode?.[theme] ?? null;
    return {
      name,
      accent,
      logoLight,
      logoDark,
      logo: theme === "dark" ? logoDark ?? logoLight : logoLight ?? logoDark,
      colors,
      report: colors?.report ?? null,
    };
  }, [hasBrand, name, accent, logoLight, logoDark, byMode, theme]);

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
        palette,
        setPalette,
        brand: brandValue,
      }}
    >
      <div className={`kasumi-theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};
