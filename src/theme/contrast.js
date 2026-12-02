// Worst-case contrast of a text or UI role on a stack of layers, composited
// over the backdrops it can sit on, in either material. Shared by the gate
// (scripts/contrast.mjs) and by createBrandPalette, so a brand colour is
// checked exactly the way the built-in themes are.

import { chart, completePalette, glass, material, modeColor, translucentRoles } from "./tokens.js";

const parseRgb = (s) => {
  const m = s.match(/rgb\((\d+) (\d+) (\d+)(?: \/ ([\d.]+))?\)/);
  return { rgb: [+m[1], +m[2], +m[3]], alpha: m[4] ? +m[4] : 1 };
};
export const channels = (s) => s.split(" ").map(Number);
export const over = (top, alpha, base) => top.map((c, i) => c * alpha + base[i] * (1 - alpha));
export const luminance = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// A colour set: Kasumi's own light or dark, or a named palette resolved over
// its mode. In glass a palette keeps its own text roles and its own glow.
export const modeSet = (mode) => ({
  name: mode,
  mode,
  color: modeColor[mode],
  status: Object.fromEntries(Object.keys(modeColor.status).map((t) => [t, modeColor.status[t][mode]])),
  chart: chart[mode],
  keeps: [],
  glassColor: {},
});
export const paletteSet = (id, data) => ({ name: id, ...completePalette(data) });

export function palette(set, kind) {
  const theme = set.mode;
  const c = set.color;
  const g = kind === "glass" ? material.glass[theme] : null;
  const layer = (role) => {
    if (role === "overlay") {
      const surface = (!set.keeps.includes("surface") && g?.channels?.surface) || c.surface;
      return parseRgb(material[kind][theme].overlay.replace("rgb(var(--mw-surface))", `rgb(${surface})`));
    }
    if (role === "card-glass") return kind === "glass" ? parseRgb(glass[theme].bg) : { rgb: channels(c.surface), alpha: 1 };
    // The top of a card's sheen gradient (none outside dark glass).
    if (role === "sheen") {
      const m = (g?.sheen ?? "").match(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/);
      return m ? { rgb: [+m[1], +m[2], +m[3]], alpha: +m[4] } : { rgb: [0, 0, 0], alpha: 0 };
    }
    if (role.startsWith("chart-"))
      return { rgb: channels(set.chart[Number(role.slice(6)) - 1]), alpha: 1 };
    // Modal::backdrop dims the page first (0.6 light, 0.7 dark).
    if (role === "scrim")
      return { rgb: channels(c.scrim), alpha: theme === "light" ? 0.6 : 0.7 };
    const [tone, part] = role.split(":");
    if (part) {
      const alpha = Number(g ? g["status-subtle-alpha"] : 1);
      return { rgb: channels(set.status[tone][part]), alpha: part === "subtle" ? alpha : 1 };
    }
    const glassChannel = !g ? undefined : set.glassColor?.[role] ?? (set.keeps.includes(role) ? undefined : g.channels?.[role]);
    const rgb = channels(glassChannel ?? c[role]);
    const alpha = translucentRoles.includes(role) && g ? Number(g.alpha[role]) : 1;
    return { rgb, alpha };
  };
  const canvas = channels((g && set.glassColor?.canvas) || c.canvas);
  const page = [{ name: "canvas", rgb: canvas }];
  if (g)
    for (const m of (set.ambient ?? g.ambient).matchAll(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g))
      page.push({ name: `glow ${m[1]} ${m[2]} ${m[3]}`, rgb: over([+m[1], +m[2], +m[3]], +m[4], canvas) });
  for (const tone of ["success", "info", "error"])
    page.push({ name: `${tone} blob`, rgb: over(channels(set.status[tone].emphasis), 0.2, canvas) });
  const stress = [
    { name: "white", rgb: [255, 255, 255] },
    { name: "black", rgb: [0, 0, 0] },
  ];
  return { layer, page, stress };
}

/** Lowest ratio of `fgRole` over `stack` across the backdrops, and which backdrop gave it. */
export function measure(set, kind, [, fgRole, stack], backdrops) {
  const p = palette(set, kind);
  let worst = { value: Infinity, where: "" };
  for (const b of backdrops(p)) {
    let bg = b.rgb;
    for (const role of stack) {
      const { rgb, alpha } = p.layer(role);
      bg = over(rgb, alpha, bg);
    }
    const fg = p.layer(fgRole).rgb;
    const value = ratio(fg, bg);
    if (value < worst.value) worst = { value, where: b.name };
  }
  return worst;
}
