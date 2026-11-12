"use client";

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext.js";

const NO_BRAND = Object.freeze({
  name: null,
  accent: null,
  logo: null,
  logoLight: null,
  logoDark: null,
  colors: null,
  report: null,
});

/**
 * The brand passed to ThemeProvider: `name`, `logo` (the one for the active
 * mode), `logoLight`, `logoDark`, `accent`, the generated `colors` for the
 * active mode and their contrast `report`. Every field is null without a brand.
 */
export const useBrand = () => useContext(ThemeContext).brand ?? NO_BRAND;
