// Palettes load on demand: a page that uses ThemeProvider and one palette must
// not carry the data of the other five, and the lazy path must serve the same
// data as the eager `palettes` registry.
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { loadPalette } from "./loadPalette.js";
import { paletteModes } from "./paletteModes.js";
import { palettes } from "./palettes.js";

const ids = Object.keys(palettes);
assert.deepEqual(Object.keys(paletteModes).sort(), [...ids].sort(), "paletteModes lists every palette");
for (const id of ids) {
  assert.equal(paletteModes[id], palettes[id].mode, `${id}: mode`);
  assert.deepEqual(await loadPalette(id), palettes[id], `${id}: loadPalette serves the registry's data`);
}

const dir = fileURLToPath(new URL("./", import.meta.url));
const bundle = async (contents) => {
  const { outputFiles } = await build({
    stdin: { contents, resolveDir: dir },
    outdir: "out",
    write: false,
    bundle: true,
    splitting: true,
    minify: true,
    format: "esm",
    jsx: "automatic",
    packages: "external",
    logLevel: "error",
  });
  return outputFiles.map((f) => ({ name: f.path.split("/").pop(), text: f.text, gzip: gzipSync(f.contents).length }));
};

// ThemeProvider: the entry chunk holds no palette; each palette is its own small chunk.
const provider = await bundle('export { ThemeProvider } from "./ThemeProvider.jsx";');
const entry = provider.find((f) => !f.name.startsWith("chunk-"));
for (const id of ids) {
  const blurb = palettes[id].blurb;
  assert.ok(!entry.text.includes(blurb), `${id} is not in the ThemeProvider entry`);
  assert.equal(provider.filter((f) => f.text.includes(blurb)).length, 1, `${id} sits in exactly one chunk`);
}
const ENTRY_BUDGET = 7000;
const CHUNK_BUDGET = 1200;
assert.ok(entry.gzip <= ENTRY_BUDGET, `ThemeProvider entry ${entry.gzip} B gzip > ${ENTRY_BUDGET}`);
for (const f of provider.filter((x) => x !== entry))
  assert.ok(f.gzip <= CHUNK_BUDGET, `${f.name} ${f.gzip} B gzip > ${CHUNK_BUDGET}`);

// One palette on its own is a few hundred bytes; the registry is all six.
const [one] = await bundle('export { default } from "./palettes/ace.js";');
const all = (await bundle('export { palettes } from "./palettes.js";')).reduce((sum, f) => sum + f.gzip, 0);
assert.ok(one.gzip < 1000, `one palette ${one.gzip} B gzip`);
assert.ok(all > one.gzip * 3, "the registry carries every palette");

console.log(`palettes ok (ThemeProvider entry ${entry.gzip} B gzip, one palette ${one.gzip} B, all ${all} B)`);
