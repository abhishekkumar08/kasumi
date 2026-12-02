// brand.js with the named palettes filled in from the full registry: the sync API
// (createBrandPalette, brandPalettes, brandCss) that accepts `palette: "ace"`.
// ThemeProvider uses brand.js directly and loads only the palette in use.

import * as brand from "./brand.js";
import { palettes } from "./palettes.js";

/** @param {any} [options] */
const withData = (options = {}) =>
  options.palette && !options.paletteData ? { ...options, paletteData: palettes[options.palette] } : options;

/** @param {Parameters<typeof brand.createBrandPalette>[0]} options */
export const createBrandPalette = (options) => brand.createBrandPalette(withData(options));

/** @param {Parameters<typeof brand.brandPalettes>[0]} options */
export const brandPalettes = (options) => brand.brandPalettes(withData(options));

/**
 * The CSS that applies a brand accent: `:root` rules for each mode and material,
 * `!important` so they win over the theme, material and palette rules at any
 * specificity. ThemeProvider injects it; a server-rendered page can put it in
 * <head> to avoid a first paint in Kasumi's own accent. "" for no or bad accent.
 *
 * @param {{ accent?: string | null, palette?: string | null }} options
 */
export const brandCss = (options = {}) => brand.brandPalettesCss(brandPalettes(options));
