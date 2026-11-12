"use client";

import { createContext } from "react";

export const ThemeContext = createContext({
  theme: "light",
  isDark: false,
  /** @param {"light" | "dark"} _theme */
  setTheme: (_theme) => {},
  toggleTheme: () => {},
  /** @type {"glass" | "solid"} */
  material: "glass",
  /** @param {"glass" | "solid"} _material */
  setMaterial: (_material) => {},
  /** @type {string | null} */
  palette: null,
  /** @param {string | null} _palette */
  setPalette: (_palette) => {},
  /** @type {null | { name: string | null, accent: string | null, logo: string | null, logoLight: string | null, logoDark: string | null, colors: ReturnType<typeof import("./brand.js").createBrandPalette> | null, report: ReturnType<typeof import("./brand.js").createBrandPalette>["report"] | null }} */
  brand: null,
});
