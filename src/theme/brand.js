// Runtime brand colour: one hex accent becomes the accent roles of a Kasumi
// palette, checked by the same contrast model as scripts/contrast.mjs (text
// 4.5:1, fills and the focus ring 3:1) in both materials. A role that fails
// has its OKLCH lightness nudged, by the smallest step that passes; hue and
// chroma stay the brand's.

import { channels, measure, modeSet, paletteSet, ratio } from "./contrast.js";
import { material, palettes } from "./tokens.js";

/** @typedef {[[string, string, string[]], number]} Pair */

const TEXT = 4.5;
const UI = 3;
const KINDS = ["solid", "glass"];
const WHITE = "255 255 255";
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** @type {Pair[]} */
const accentPairs = [
  [["primary button", "fg-on-accent", ["accent"]], TEXT],
  [["accent fill vs card", "accent", ["surface"]], UI],
  [["accent fill vs page", "accent", []], UI],
  [["accent fill in glass card", "accent", ["card-glass", "sheen"]], UI],
];
/** @type {Pair[]} */
const hoverPairs = [[["primary button hover", "fg-on-accent", ["accent-hover"]], TEXT]];
/** @type {Pair[]} */
const pressedPairs = [[["primary button pressed", "fg-on-accent", ["accent-pressed"]], TEXT]];
/** @type {Pair[]} */
const subtlePairs = [
  [["active nav row", "fg", ["surface", "accent-subtle"]], TEXT],
  [["selected list row, muted", "fg-muted", ["surface", "accent-subtle"]], TEXT],
  [["chrome active nav", "fg", ["overlay", "accent-subtle"]], TEXT],
];
/** @type {Pair[]} */
const accentFgPairs = [
  [["accent text on card", "accent-fg", ["surface"]], TEXT],
  [["accent text on page", "accent-fg", []], TEXT],
  [["accent text in glass card", "accent-fg", ["card-glass", "sheen"]], TEXT],
  [["accent text on selected row", "accent-fg", ["surface", "accent-subtle"]], TEXT],
];
/** @type {Pair[]} */
const focusPairs = [
  [["focus vs card", "focus", ["surface"]], UI],
  [["focus vs page", "focus", []], UI],
  [["focus in glass card", "focus", ["card-glass", "sheen"]], UI],
];

/** Every pair a brand's accent roles are drawn in, with its minimum ratio. */
/** @type {Pair[]} */
export const brandPairs = [...accentPairs, ...hoverPairs, ...pressedPairs, ...subtlePairs, ...accentFgPairs, ...focusPairs];

/** @param {unknown} value */
export const isHexColor = (value) => typeof value === "string" && HEX.test(value.trim());

const toHex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
const parseHex = (value) => {
  let h = value.trim().replace("#", "").toLowerCase();
  if (h.length === 3) h = [...h].map((d) => d + d).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

const decode = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const encode = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

// OKLab, Björn Ottosson's matrices.
function toOklch(rgb) {
  const [r, g, b] = rgb.map((v) => decode(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: L, c: Math.hypot(A, B), h: Math.atan2(B, A) };
}

function linear({ l: L, c, h }) {
  const A = c * Math.cos(h);
  const B = c * Math.sin(h);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const inGamut = (lch) => linear(lch).every((v) => v >= -1e-4 && v <= 1 + 1e-4);

// Out of sRGB, chroma gives way and lightness and hue hold.
function toRgb(lch) {
  let fit = lch;
  if (!inGamut(lch)) {
    let [lo, hi] = [0, lch.c];
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut({ ...lch, c: mid })) lo = mid;
      else hi = mid;
    }
    fit = { ...lch, c: lo };
  }
  return linear(fit).map((v) => Math.round(encode(Math.min(1, Math.max(0, v))) * 255));
}

const STEP = 0.005;

// The colour closest in lightness to `from` (hue and chroma kept) that passes,
// trying `prefer` (-1 darker, +1 lighter) first at each distance.
function seek(from, passes, prefer, exact) {
  if (passes(exact ?? toRgb(from))) return exact ?? toRgb(from);
  for (let i = 1; i <= 1 / STEP; i++)
    for (const dir of [prefer, -prefer]) {
      const l = from.l + dir * i * STEP;
      if (l < 0 || l > 1) continue;
      const rgb = toRgb({ ...from, l });
      if (passes(rgb)) return rgb;
    }
  return null;
}

const str = (rgb) => rgb.join(" ");

/**
 * A palette override for one brand accent: accent, accent-hover, accent-pressed,
 * accent-subtle, accent-fg, fg-on-accent and focus, as "r g b" channels like
 * every Kasumi token. `glassColor` holds the glass material's accent-subtle.
 * `report` lists each role moved off the brand colour, and why.
 *
 * @param {{ accent: string, mode?: "light" | "dark", palette?: string | null }} options
 */
export function createBrandPalette({ accent, mode = "light", palette = null } = /** @type {any} */ ({})) {
  if (!isHexColor(accent)) throw new TypeError(`createBrandPalette: accent must be a hex colour, got ${String(accent)}`);
  if (palette != null && !(palette in palettes)) throw new TypeError(`createBrandPalette: unknown palette ${palette}`);
  const base = palette ? paletteSet(palette) : modeSet(mode === "dark" ? "dark" : "light");
  const theme = base.mode;
  const glassBase =
    base.glassColor?.["accent-subtle"] ??
    (base.keeps.includes("accent-subtle") ? base.color["accent-subtle"] : material.glass[theme].channels["accent-subtle"]);
  const brand = { ...base.color };
  const brandGlass = { ...(base.glassColor ?? {}), "accent-subtle": glassBase };
  const setWith = (roles = {}, glassRoles = {}) => ({
    ...base,
    color: { ...brand, ...roles },
    glassColor: { ...brandGlass, ...glassRoles },
  });
  const worst = (set, pair, kinds = KINDS) => Math.min(...kinds.map((k) => measure(set, k, pair, (p) => p.page).value));
  const failing = (set, pairs, kinds) =>
    pairs.flatMap(([pair, min]) => {
      const v = worst(set, pair, kinds);
      return v < min ? [`${pair[0]} ${v.toFixed(2)}:1 (needs ${min}:1)`] : [];
    });
  const ok = (set, pairs, kinds) => failing(set, pairs, kinds).length === 0;

  const input = parseHex(accent);
  const brandLch = toOklch(input);
  const darker = theme === "light" ? -1 : 1;
  const adjustments = [];
  const note = (role, natural, final, reason) => {
    if (str(natural) !== str(final)) adjustments.push({ role, from: toHex(natural), to: toHex(final), reason });
  };

  // Accent and the text on it: white or the mode's ink, whichever needs the smaller nudge.
  const inks = [WHITE, theme === "light" ? base.color.fg : base.color["fg-inverse"]];
  const options = inks.flatMap((ink) => {
    const away = luminanceOf(ink) > 0.5 ? -1 : 1;
    const rgb = seek(brandLch, (c) => ok(setWith({ accent: str(c), "fg-on-accent": ink }), accentPairs), away, input);
    return rgb ? [{ ink, rgb, shift: Math.abs(toOklch(rgb).l - brandLch.l), contrast: ratio(rgb, channels(ink)) }] : [];
  });
  options.sort((a, b) => a.shift - b.shift || b.contrast - a.contrast);
  const { ink, rgb: accentRgb } = options[0];
  note("accent", input, accentRgb, failing(setWith({ accent: str(input), "fg-on-accent": ink }), accentPairs).join("; "));
  Object.assign(brand, { accent: str(accentRgb), "fg-on-accent": ink });
  const accentLch = toOklch(accentRgb);

  // Hover and pressed: a lightness step, darker in light mode and lighter in dark,
  // the other way when the accent is at the end of the range or the text would fail.
  const inkPasses = (c) => ratio(c, channels(ink)) >= TEXT;
  const step = (size, dir) => toRgb({ ...accentLch, l: Math.min(1, Math.max(0, accentLch.l + dir * size)) });
  const usable = (c, size) => inkPasses(c) && Math.abs(toOklch(c).l - accentLch.l) > size / 2;
  let dir = theme === "light" ? -1 : 1;
  if (!usable(step(0.05, dir), 0.05)) dir = -dir;
  const shade = (size) => {
    const c = step(size, dir);
    return inkPasses(c) ? c : seek({ ...accentLch, l: accentLch.l + dir * size }, inkPasses, -dir);
  };
  brand["accent-hover"] = str(shade(0.05));
  brand["accent-pressed"] = str(shade(0.1));

  // Selected and active rows: a faint brand tint in solid, the accent itself under
  // the glass material's own alpha in glass (the glass neutral if that fails).
  const surface = toOklch(channels(base.color.surface));
  const tint =
    theme === "light"
      ? { l: Math.max(surface.l - 0.045, 0.9), c: Math.min(brandLch.c, 0.035), h: brandLch.h }
      : { l: Math.min(surface.l + 0.07, 0.5), c: Math.min(brandLch.c, 0.06), h: brandLch.h };
  const subtle = seek(tint, (c) => ok(setWith({ "accent-subtle": str(c) }), subtlePairs, ["solid"]), -darker);
  note("accent-subtle", toRgb(tint), subtle, failing(setWith({ "accent-subtle": str(toRgb(tint)) }), subtlePairs, ["solid"]).join("; "));
  brand["accent-subtle"] = str(subtle);
  const glassFailures = failing(setWith({}, { "accent-subtle": brand.accent }), subtlePairs, ["glass"]);
  if (glassFailures.length) adjustments.push({ role: "accent-subtle (glass)", from: toHex(accentRgb), to: toHex(channels(glassBase)), reason: glassFailures.join("; ") });
  brandGlass["accent-subtle"] = glassFailures.length ? glassBase : brand.accent;

  // Accent-coloured text, and the focus ring: the accent when it passes, else nudged.
  const fg = seek(accentLch, (c) => ok(setWith({ "accent-fg": str(c) }), accentFgPairs), darker, accentRgb);
  note("accent-fg", accentRgb, fg, failing(setWith({ "accent-fg": brand.accent }), accentFgPairs).join("; "));
  brand["accent-fg"] = str(fg);
  const focus = seek(accentLch, (c) => ok(setWith({ focus: str(c) }), focusPairs), darker, accentRgb);
  note("focus", accentRgb, focus, failing(setWith({ focus: brand.accent }), focusPairs).join("; "));
  brand.focus = str(focus);

  const final = setWith();
  const contrast = Object.fromEntries(brandPairs.map(([pair]) => [pair[0], Number(worst(final, pair).toFixed(2))]));
  const color = Object.fromEntries(
    ["accent", "accent-hover", "accent-pressed", "accent-subtle", "accent-fg", "fg-on-accent", "focus"].map((r) => [r, brand[r]])
  );
  return {
    mode: theme,
    color,
    glassColor: { "accent-subtle": brandGlass["accent-subtle"] },
    report: {
      input: toHex(input),
      mode: theme,
      palette,
      passes: brandPairs.every(([pair, min]) => worst(final, pair) >= min),
      adjustments,
      contrast,
    },
  };
}

function luminanceOf(ch) {
  const [r, g, b] = channels(ch).map((v) => decode(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const declarations = (roles) =>
  Object.entries(roles)
    .map(([role, v]) => `--mw-${role}:${v} !important;`)
    .join("");

/**
 * The brand palettes for an accent: both modes, or the one mode a named palette
 * fixes. null when the accent is missing or not a hex colour.
 *
 * @param {{ accent?: string | null, palette?: string | null }} options
 */
export function brandPalettes({ accent, palette = null } = {}) {
  if (!isHexColor(accent)) return null;
  if (palette) {
    const p = createBrandPalette({ accent, palette });
    return { [p.mode]: p };
  }
  return { light: createBrandPalette({ accent, mode: "light" }), dark: createBrandPalette({ accent, mode: "dark" }) };
}

/** CSS for palettes from `brandPalettes`; "" for null. */
export function brandPalettesCss(byMode) {
  if (!byMode) return "";
  const both = Boolean(byMode.light && byMode.dark);
  return Object.values(byMode)
    .map((p) => {
      const sel = both && p.mode === "dark" ? ".dark" : "";
      return `:root${sel}{${declarations(p.color)}}:root.glass${sel}{${declarations(p.glassColor)}}`;
    })
    .join("");
}

/**
 * The CSS that applies a brand accent: `:root` rules for each mode and material,
 * `!important` so they win over the theme, material and palette rules at any
 * specificity. ThemeProvider injects it; a server-rendered page can put it in
 * <head> to avoid a first paint in Kasumi's own accent. "" for no or bad accent.
 *
 * @param {{ accent?: string | null, palette?: string | null }} options
 */
export const brandCss = (options = {}) => brandPalettesCss(brandPalettes(options));
