// Class strings the layout primitives render, from the .jsx bundled with esbuild (packages stay external).
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const cache = fileURLToPath(new URL("../../node_modules/.cache/", import.meta.url));
await mkdir(cache, { recursive: true });
const dir = await mkdtemp(join(cache, "kasumi-layout-"));
try {
  const out = join(dir, "layout.mjs");
  await build({
    stdin: {
      contents: 'export { Stack } from "./Stack.jsx"; export { Row } from "./Row.jsx"; export { Grid } from "./Grid.jsx"; export { Card, CardContent } from "./Card.jsx";',
      resolveDir: fileURLToPath(new URL("./", import.meta.url)),
    },
    outfile: out,
    bundle: true,
    packages: "external",
    platform: "node",
    format: "esm",
    jsx: "automatic",
    logLevel: "error",
  });
  const { Stack, Row, Grid, Card, CardContent } = await import(pathToFileURL(out).href);
  const classOf = (el) => renderToStaticMarkup(el).match(/class="([^"]*)"/)?.[1].split(" ").sort().join(" ");
  const classes = (...names) => names.sort().join(" ");

  assert.equal(classOf(createElement(Stack, { gap: 3 })), classes("flex", "flex-col", "gap-3"));
  assert.equal(classOf(createElement(Stack)), classes("flex", "flex-col", "gap-4"));
  assert.equal(classOf(createElement(Stack, { gap: 1, align: "start", className: "w-full" })), classes("flex", "flex-col", "gap-1", "items-start", "w-full"));

  assert.equal(classOf(createElement(Row)), classes("flex", "flex-wrap", "gap-2", "items-center"));
  assert.equal(
    classOf(createElement(Row, { gap: 3, justify: "between", wrap: false })),
    classes("flex", "gap-3", "items-center", "justify-between")
  );
  assert.equal(classOf(createElement(Row, { align: "stretch" })), classes("flex", "flex-wrap", "gap-2", "items-stretch"));

  assert.equal(classOf(createElement(Grid)), classes("grid", "gap-4"));
  assert.equal(classOf(createElement(Grid, { cols: 3 })), classes("grid", "gap-4", "grid-cols-3"));
  assert.equal(
    classOf(createElement(Grid, { gap: 6, cols: { base: 1, sm: 2, lg: 4 } })),
    classes("grid", "gap-6", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4")
  );

  const cardClass = (el) => classOf(el).split(" ");
  assert.ok(["flex", "flex-col", "gap-3"].every((c) => cardClass(createElement(Card, { gap: 3 })).includes(c)));
  assert.ok(["flex", "flex-col", "gap-4"].every((c) => cardClass(createElement(CardContent, { gap: 4 })).includes(c)));
  assert.ok(!cardClass(createElement(Card)).includes("flex"));
  assert.ok(!cardClass(createElement(CardContent)).includes("flex"));

  assert.match(renderToStaticMarkup(createElement(Stack, { as: "ul", id: "x" })), /^<ul class="[^"]*" id="x"><\/ul>$/);
  console.log("layout ok");
} finally {
  await rm(dir, { recursive: true, force: true });
}
