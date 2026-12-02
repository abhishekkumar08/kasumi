import assert from "node:assert/strict";
import { extendTailwindMerge } from "tailwind-merge";
import { classStrings, classTokens } from "../../scripts/gen-merge-config.mjs";
import { semanticSpacing } from "../theme/spacing.js";
import { typography } from "../theme/typography.js";
import { cn } from "./cn.js";

assert.equal(
  cn("text-title text-fg", "text-fg-muted"),
  "text-title text-fg-muted"
);
assert.equal(cn("text-body", "text-title"), "text-title");
assert.equal(cn("p-card", "p-4"), "p-4");
assert.equal(cn("rounded-card", "rounded-2xl"), "rounded-2xl");
assert.equal(cn("shadow-raised", "shadow-modal"), "shadow-modal");
assert.equal(
  cn("bg-surface", false && "bg-error-subtle", "px-control-x"),
  "bg-surface px-control-x"
);
assert.equal(cn("border-line", "border-error-line"), "border-error-line");

// cn merges with a cut-down tailwind-merge config (mergeConfig.js). Against the
// full default config it must give the same result for every class string
// Kasumi writes, and for every pair of class names that sort next to each other
// (the same family: p-, px-, pt-; text-, rounded-).
const full = extendTailwindMerge({
  extend: {
    theme: { spacing: Object.keys(semanticSpacing) },
    classGroups: {
      "font-size": [{ text: Object.keys(typography) }],
      shadow: [{ shadow: ["raised", "overlay", "modal"] }],
      rounded: [{ rounded: ["control", "card", "overlay", "pill"] }],
    },
  },
});
const tokens = classTokens().sort();
const inputs = [...classStrings().filter((s) => s.includes(" "))];
tokens.forEach((t, i) => {
  for (const other of tokens.slice(i + 1, i + 41)) inputs.push(`${t} ${other}`, `${other} ${t}`);
});
const mismatches = inputs.filter((s) => cn(s) !== full(s));
assert.deepEqual(
  mismatches.slice(0, 5).map((s) => [s, cn(s), full(s)]),
  [],
  `cn differs from full tailwind-merge on ${mismatches.length} inputs; run node scripts/gen-merge-config.mjs`
);
console.log(`cn ok (${inputs.length} inputs match full tailwind-merge)`);
