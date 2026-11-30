// Each component carries only its own strings: a bundle holds constants/copy/<name>.js only when it
// also holds the component <Name>, and no component reaches the combined COMPONENT_COPY.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { COMPONENT_COPY, SUPPORT_COPY } from "./componentCopy.js";

const src = fileURLToPath(new URL("../", import.meta.url));
const copyDir = fileURLToPath(new URL("./copy/", import.meta.url));
const components = readdirSync(`${src}components`, {
  recursive: true,
  encoding: "utf8",
})
  .filter((f) => f.endsWith(".jsx"))
  .map((f) => `${src}components/${f}`);

const { metafile } = await build({
  entryPoints: components,
  outdir: "out",
  write: false,
  bundle: true,
  packages: "external",
  format: "esm",
  jsx: "automatic",
  metafile: true,
  logLevel: "error",
});

const shared = new Set(["shared.js", "support.js"]);
const owner = (copyFile) => basename(copyFile, ".js").toLowerCase();
let checked = 0;
for (const [out, { entryPoint, inputs }] of Object.entries(metafile.outputs)) {
  const files = Object.entries(inputs)
    .filter(([, v]) => v.bytesInOutput > 0)
    .map(([f]) => f);
  assert.ok(
    !files.some((f) => f.endsWith("constants/componentCopy.js")),
    `${entryPoint} pulls in the combined COMPONENT_COPY`
  );
  const carried = new Set(
    files
      .filter((f) => f.includes("components/"))
      .map((f) => basename(f, ".jsx").toLowerCase())
  );
  for (const f of files.filter(
    (f) => f.includes("constants/copy/") && !shared.has(basename(f))
  )) {
    assert.ok(
      carried.has(owner(f)),
      `${out}: ${entryPoint} carries ${f} without its component`
    );
    checked++;
  }
}
assert.ok(checked > 30, "the bundles were read");

const button = Object.values(metafile.outputs).find((o) =>
  o.entryPoint.endsWith("components/Button.jsx")
);
const buttonCopy = Object.keys(button.inputs).filter(
  (f) => f.includes("constants/") && button.inputs[f].bytesInOutput > 0
);
assert.deepEqual(
  buttonCopy.map((f) => basename(f)).sort(),
  ["shared.js", "spinner.js"],
  "Button carries only its Spinner's label"
);

// The combined object is every component's copy: same keys, same values where two modules share one.
const modules = await Promise.all(
  readdirSync(copyDir)
    .filter((f) => !shared.has(f))
    .map((f) => import(new URL(`./copy/${f}`, import.meta.url).href))
);
for (const mod of modules)
  for (const part of Object.values(mod))
    for (const [key, value] of Object.entries(part))
      assert.equal(COMPONENT_COPY[key], value, key);
assert.equal(SUPPORT_COPY.LAUNCHER, "Feedback / Bug");

console.log(
  `copy check passed (${Object.keys(metafile.outputs).length} components, ${Object.keys(COMPONENT_COPY).length} strings)`
);
