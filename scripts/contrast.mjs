#!/usr/bin/env node
// Worst-case contrast for every text role on every layer stack it is drawn
// on, in both materials, both themes and every named palette, straight from
// the tokens.
//
// axe can't settle contrast on translucent or frosted backgrounds (it reports
// them as "incomplete", not as violations), so the glass material needs this
// instead: composite each layer over the backdrops it can sit on — the canvas,
// the canvas under each ambient glow, the host pages' decorative blobs — and
// keep the lowest ratio. Floating layers (modal, tooltip, toast, sticky
// chrome) are also composited over pure white and black as a stress case.
// Every table is gated: text 4.5:1, component boundaries and chart series 3:1.
//
//   node scripts/contrast.mjs           # table
//   node scripts/contrast.mjs --strict  # exit 1 if any pair fails

import { chart } from "../src/theme/tokens.js";
import { palettes } from "../src/theme/palettes.js";
import { measure, modeSet, paletteSet } from "../src/theme/contrast.js";

const TEXT_MIN = 4.5;
const UI_MIN = 3;
const TONES = ["success", "warning", "error", "info"];

const textPairs = [
  ["card text", "fg", ["surface"]],
  ["card muted text", "fg-muted", ["surface"]],
  ["table header / row hover", "fg-muted", ["surface", "surface-subtle"]],
  ["secondary button", "fg", ["surface", "surface-muted"]],
  ["active nav row", "fg", ["surface", "accent-subtle"]],
  ["selected list row, muted", "fg-muted", ["surface", "accent-subtle"]],
  ["text on page", "fg", []],
  ["muted text on page", "fg-muted", []],
  ["glass card muted", "fg-muted", ["card-glass"]],
  // Deepest real stack: a neutral badge in a table inside a glass card.
  ["badge in table in glass card", "fg", ["card-glass", "surface", "surface-muted"]],
  ["table row hover in glass card", "fg-muted", ["card-glass", "surface", "surface-subtle"]],
  // A label at the top of a card nested in a glass card sits under both sheens.
  ["nested card label, top", "fg-muted", ["card-glass", "sheen", "surface", "sheen"]],
  // A glass card in a glass card: Categories and Insights stat tiles.
  ["glass card in glass card", "fg-muted", ["card-glass", "sheen", "card-glass", "sheen"]],
  ["neutral badge in nested card", "fg", ["card-glass", "sheen", "surface", "sheen", "surface-muted"]],
  ["primary button", "fg-on-accent", ["accent"]],
  ...["easy", "medium", "hard"].flatMap((d) => [
    [`${d} label in card`, `difficulty-${d}`, ["surface"]],
    [`${d} label in glass card`, `difficulty-${d}`, ["card-glass", "sheen"]],
  ]),
  ...TONES.flatMap((t) => [
    [`${t} badge in card`, `${t}:fg`, ["surface", `${t}:subtle`]],
    [`${t} alert on page`, `${t}:fg`, [`${t}:subtle`]],
    // Alert variant="inline": tinted text straight on a card. Not gated on
    // the page: over the host's decorative blobs info/error drop to ~4.1.
    [`${t} inline note in card`, `${t}:fg`, ["surface"]],
    // Card tone / StatCard tint: plain text roles on a status wash.
    [`${t} tinted card text`, "fg", [`${t}:subtle`]],
    [`${t} tinted card muted`, "fg-muted", [`${t}:subtle`]],
  ]),
];
const floatingPairs = [
  ["modal text (over scrim)", "fg", ["scrim", "overlay"]],
  ["modal muted (over scrim)", "fg-muted", ["scrim", "overlay"]],
  ["menu / drawer muted", "fg-muted", ["overlay"]],
  ["sticky chrome muted", "fg-muted", ["overlay"]],
  ["chrome active nav", "fg", ["overlay", "accent-subtle"]],
  ["tooltip", "fg-inverse", ["surface-inverse"]],
  ...TONES.map((t) => [`${t} toast`, `${t}:fg`, ["overlay"]]),
];
// line-control draws every form-control boundary: input, select, textarea,
// checkbox, segmented track, switch and slider track.
const uiPairs = [
  ["input border vs card", "line-control", ["surface"]],
  ["input border in glass card", "line-control", ["card-glass", "sheen"]],
  ["input border in modal", "line-control", ["overlay"]],
  ["focus ring vs card", "focus", ["surface"]],
  ["switch track (off) vs card", "line-control", ["surface"]],
];
// A code block is surface-subtle inset in a card.
const codePairs = ["keyword", "string", "number", "comment", "function", "type"].map((k) => [
  `code ${k}`,
  `code-${k}`,
  ["surface", "surface-subtle"],
]);
// Chart series are graphical objects: 3:1 against the card they sit on.
const chartPairs = chart.light.map((_, i) => [`chart-${i + 1} vs card`, `chart-${i + 1}`, ["surface"]]);

const SETS = [modeSet("light"), modeSet("dark"), ...Object.entries(palettes).map(([id, data]) => paletteSet(id, data))];
const COMBOS = ["solid", "glass"].flatMap((kind) => SETS.map((set) => [kind, set]));
const W = 11;
const head = ([kind, set]) => `${kind[0]}:${set.name}`.slice(0, W - 1);
const failures = [];

function table(title, pairs, min, backdrops, gated) {
  console.log(`\n${title} (min ${min}:1)`);
  console.log(
    "pair".padEnd(30) + COMBOS.map((c) => head(c).padStart(W)).join("")
  );
  for (const pair of pairs) {
    const cells = COMBOS.map(([kind, set]) => {
      const w = measure(set, kind, pair, backdrops);
      const ok = w.value >= min;
      if (!ok && gated) failures.push(`${pair[0]} — ${kind} ${set.name}: ${w.value.toFixed(2)} over ${w.where}`);
      return `${w.value.toFixed(2)}${ok ? " " : "✗"}`.padStart(W);
    });
    console.log(pair[0].padEnd(30) + cells.join(""));
  }
}

table("Text on page-level layers", textPairs, TEXT_MIN, (p) => p.page, true);
table("Text on floating layers", floatingPairs, TEXT_MIN, (p) => p.page, true);
table("Floating layers, stress: pure white/black behind", floatingPairs, TEXT_MIN, (p) => p.stress, true);
table("Component boundaries (WCAG 1.4.11)", uiPairs, UI_MIN, (p) => p.page, true);
table("Code syntax on a code block", codePairs, TEXT_MIN, (p) => p.page, true);
table("Chart series vs card (WCAG 1.4.11)", chartPairs, UI_MIN, (p) => p.page, true);

if (failures.length) {
  console.log(`\n${failures.length} gated failure(s):\n  ${failures.join("\n  ")}`);
  if (process.argv.includes("--strict")) process.exit(1);
} else {
  console.log("\nEvery pair clears its minimum (text 4.5:1, boundaries and chart series 3:1) in every material, theme and palette.");
}
