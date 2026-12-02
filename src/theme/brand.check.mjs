import assert from "node:assert/strict";
import { isHexColor } from "./brand.js";
import { brandCss, createBrandPalette } from "./brandApi.js";
import { measure, modeSet, paletteSet, ratio, channels } from "./contrast.js";
import { palettes } from "./palettes.js";

const ROLES = ["accent", "accent-hover", "accent-pressed", "accent-subtle", "accent-fg", "fg-on-accent", "focus"];
const CHANNEL = /^\d{1,3} \d{1,3} \d{1,3}$/;

assert.equal(isHexColor("#1d4ed8"), true);
assert.equal(isHexColor("#abc"), true);
assert.equal(isHexColor("1d4ed8"), true);
assert.equal(isHexColor("#12345"), false);
assert.equal(isHexColor("blue"), false);
assert.equal(isHexColor(undefined), false);
assert.throws(() => createBrandPalette({ accent: "blue" }), TypeError);

const blue = createBrandPalette({ accent: "#1d4ed8", mode: "light" });
assert.equal(blue.mode, "light");
for (const role of ROLES) assert.match(blue.color[role], CHANNEL, role);
assert.match(blue.glassColor["accent-subtle"], CHANNEL);
assert.equal(blue.color.accent, "29 78 216", "an accent that already passes is kept as given");
assert.equal(blue.color["fg-on-accent"], "255 255 255");
assert.equal(blue.report.input, "#1d4ed8");
assert.ok(!blue.report.adjustments.some((a) => a.role === "accent"));

const short = createBrandPalette({ accent: "#fff", mode: "dark" });
assert.equal(short.report.input, "#ffffff");

// Yellow cannot carry text and fails 3:1 against a white card: it is darkened, and the report says why.
const yellow = createBrandPalette({ accent: "#ffd500", mode: "light" });
const moved = yellow.report.adjustments.find((a) => a.role === "accent");
assert.ok(moved, "yellow on light is adjusted");
assert.equal(moved.from, "#ffd500");
assert.notEqual(moved.to, "#ffd500");
assert.match(moved.reason, /:1/);
assert.ok(ratio(channels(yellow.color.accent), [255, 255, 255]) >= 3);
assert.equal(yellow.report.passes, true);

// Hover and pressed are real steps, not copies of the accent.
for (const p of [blue, yellow, short]) {
  assert.notEqual(p.color["accent-hover"], p.color.accent);
  assert.notEqual(p.color["accent-pressed"], p.color["accent-hover"]);
}

// A palette fixes the mode and is the base the brand is checked against.
const onAce = createBrandPalette({ accent: "#e11d48", palette: "ace" });
assert.equal(onAce.mode, "dark");
assert.equal(onAce.report.palette, "ace");
assert.throws(() => createBrandPalette({ accent: "#e11d48", palette: "nope" }), TypeError);

const css = brandCss({ accent: "#1d4ed8" });
assert.match(css, /^:root\{--mw-accent:\d+ \d+ \d+ !important;/);
for (const sel of [":root{", ":root.glass{", ":root.dark{", ":root.glass.dark{"]) assert.ok(css.includes(sel), sel);
const paletteCss = brandCss({ accent: "#1d4ed8", palette: "pastel" });
assert.ok(!paletteCss.includes(":root.dark{"), "a palette has one mode");
assert.equal(brandCss({}), "");
assert.equal(brandCss({ accent: "nope" }), "");

// The gate: random accents over every base (light, dark, each palette), in both
// materials. A seeded generator keeps failures reproducible.
let seed = 0x5eed;
const random = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const hex = () => `#${Math.floor(random() * 0xffffff).toString(16).padStart(6, "0")}`;
const accents = [...Array.from({ length: 50 }, hex), "#000000", "#ffffff", "#808080", "#ff0000", "#00ff00", "#0000ff", "#ffff00"];
const bases = [
  { mode: "light", set: modeSet("light") },
  { mode: "dark", set: modeSet("dark") },
  ...Object.entries(palettes).map(([id, data]) => ({ palette: id, set: paletteSet(id, data) })),
];

// Every pair an accent role is drawn in: text 4.5:1, UI (fills, focus ring) 3:1.
const gate = [
  [["primary button", "fg-on-accent", ["accent"]], 4.5],
  [["primary button hover", "fg-on-accent", ["accent-hover"]], 4.5],
  [["primary button pressed", "fg-on-accent", ["accent-pressed"]], 4.5],
  [["accent text on card", "accent-fg", ["surface"]], 4.5],
  [["accent text on page", "accent-fg", []], 4.5],
  [["accent text in glass card", "accent-fg", ["card-glass", "sheen"]], 4.5],
  [["accent text on selected row", "accent-fg", ["surface", "accent-subtle"]], 4.5],
  [["active nav row", "fg", ["surface", "accent-subtle"]], 4.5],
  [["selected list row, muted", "fg-muted", ["surface", "accent-subtle"]], 4.5],
  [["chrome active nav", "fg", ["overlay", "accent-subtle"]], 4.5],
  [["accent fill vs card", "accent", ["surface"]], 3],
  [["accent fill vs page", "accent", []], 3],
  [["accent fill in glass card", "accent", ["card-glass", "sheen"]], 3],
  [["focus vs card", "focus", ["surface"]], 3],
  [["focus vs page", "focus", []], 3],
  [["focus in glass card", "focus", ["card-glass", "sheen"]], 3],
];

const failures = [];
let checked = 0;
for (const accent of accents)
  for (const base of bases) {
    const brand = createBrandPalette({ accent, mode: base.mode, palette: base.palette });
    const set = {
      ...base.set,
      color: { ...base.set.color, ...brand.color },
      glassColor: { ...(base.set.glassColor ?? {}), ...brand.glassColor },
    };
    for (const kind of ["solid", "glass"])
      for (const [pair, min] of gate) {
        const w = measure(set, kind, pair, (p) => p.page);
        checked++;
        if (w.value < min) failures.push(`${accent} ${base.palette ?? base.mode} ${kind}: ${pair[0]} ${w.value.toFixed(2)} < ${min}`);
      }
  }
assert.deepEqual(failures, [], failures.join("\n"));
console.log(`brand ok (${accents.length} accents × ${bases.length} bases × 2 materials, ${checked} pairs)`);
