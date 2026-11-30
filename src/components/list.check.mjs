// ListRow: a string title and description truncate with a 4px gap; a node is left to wrap with an 8px gap.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const cache = fileURLToPath(new URL("../../node_modules/.cache/", import.meta.url));
await mkdir(cache, { recursive: true });
const dir = await mkdtemp(join(cache, "kasumi-list-"));
try {
  const out = join(dir, "list.mjs");
  await build({
    stdin: { contents: 'export { ListRow } from "./List.jsx";', resolveDir: fileURLToPath(new URL("./", import.meta.url)) },
    outfile: out,
    bundle: true,
    packages: "external",
    platform: "node",
    format: "esm",
    jsx: "automatic",
    logLevel: "error",
  });
  const { ListRow } = await import(pathToFileURL(out).href);
  const spans = (props) => [...renderToStaticMarkup(createElement(ListRow, props)).matchAll(/<span class="([^"]*)">/g)].map((m) => m[1].split(" "));
  const find = (all, cls) => all.find((c) => c.includes(cls));

  const text = spans({ title: "Name", description: "Detail" });
  assert.ok(find(text, "text-label").includes("truncate"), "string title truncates");
  assert.ok(find(text, "text-caption").includes("mt-1") && find(text, "text-caption").includes("truncate"), "string description: 4px gap, truncates");

  const node = spans({ title: createElement("a", { href: "/x" }, "Name"), description: createElement("b", null, "Badge") });
  assert.ok(!find(node, "text-label").includes("truncate"), "node title is not clipped");
  assert.ok(find(node, "text-caption").includes("mt-2") && !find(node, "text-caption").includes("truncate"), "node description: 8px gap, wraps");

  const bare = spans({ title: "Name" });
  assert.equal(find(bare, "text-caption"), undefined, "no description renders no description line");
  console.log("list.check: ok");
} finally {
  await rm(dir, { recursive: true, force: true });
}
