// axe on the SelectMenu trigger, rendered to HTML and loaded in jsdom.
// The .jsx is bundled with esbuild first (packages stay external).
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import axe from "axe-core";
import { build } from "esbuild";
import { JSDOM, VirtualConsole } from "jsdom";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Inside node_modules so the bundle's bare imports resolve from the repo.
const cache = fileURLToPath(new URL("../../node_modules/.cache/", import.meta.url));
await mkdir(cache, { recursive: true });
const dir = await mkdtemp(join(cache, "kasumi-a11y-"));
const out = join(dir, "SelectMenu.mjs");
await build({
  entryPoints: [fileURLToPath(new URL("./SelectMenu.jsx", import.meta.url))],
  outfile: out,
  bundle: true,
  packages: "external",
  platform: "node",
  format: "esm",
  jsx: "automatic",
  logLevel: "error",
});
const { SelectMenu } = await import(pathToFileURL(out).href);

// Popover's layout effect only runs in a browser; React warns about it when rendering to a string.
const consoleError = console.error;
console.error = (message, ...rest) => {
  if (String(message).includes("useLayoutEffect does nothing on the server")) return;
  consoleError(message, ...rest);
};

const options = [
  { value: "5a", label: "Class 5-A" },
  { value: "5b", label: "Class 5-B" },
];

async function audit(props) {
  const html = renderToStaticMarkup(createElement(SelectMenu, { options, ...props }));
  const dom = new JSDOM(`<!doctype html><html lang="en"><head><title>t</title></head><body><main>${html}</main></body></html>`, {
    runScripts: "outside-only",
    virtualConsole: new VirtualConsole(),
  });
  // label-content-name-mismatch drops text it takes for an icon ligature, judged by drawing
  // it on a canvas. jsdom has none, so this one draws every glyph as solid ink: plain text.
  dom.window.eval(`HTMLCanvasElement.prototype.getContext = function () {
    return { canvas: this, measureText: (t) => ({ width: [...t].length * 30 }), fillText() {}, clearRect() {},
      getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.ceil(w) * Math.ceil(h) * 4).fill(255) }) };
  };`);
  dom.window.eval(axe.source);
  const trigger = dom.window.document.querySelector('button[aria-haspopup]');
  const results = await dom.window.axe.run(dom.window.document, {
    rules: { "label-content-name-mismatch": { enabled: true }, "color-contrast": { enabled: false } },
  });
  dom.window.axe.setup(dom.window.document);
  const name = dom.window.axe.commons.text.accessibleTextVirtual(dom.window.axe.utils.getNodeFromTree(trigger));
  dom.window.axe.teardown();
  return {
    name,
    text: trigger.textContent.trim(),
    violations: results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`),
    mismatchRan: [...results.passes, ...results.violations].some((r) => r.id === "label-content-name-mismatch"),
  };
}

try {
  const cases = [
    [{ label: "Class", value: "5a" }, "Class 5-A"],
    [{ "aria-label": "Class", value: "5b" }, "Class 5-B"],
    [{ label: "Class" }, "Select"],
    [{ "aria-label": "Class", placeholder: "Pick a class" }, "Pick a class"],
  ];
  for (const [props, shown] of cases) {
    const r = await audit(props);
    const tag = JSON.stringify(props);
    assert.ok(r.text.includes(shown), `${tag}: trigger shows "${shown}", got "${r.text}"`);
    assert.ok(r.name.includes(r.text), `${tag}: name "${r.name}" must contain the visible "${r.text}"`);
    assert.ok(r.name.startsWith("Class"), `${tag}: name "${r.name}" keeps the field name first`);
    assert.ok(r.mismatchRan, `${tag}: label-content-name-mismatch was not applicable`);
    assert.equal(r.violations.length, 0, `${tag}:\n${r.violations.join("\n")}`);
  }
  const unnamed = await audit({ value: "5a" });
  assert.equal(unnamed.name, "Class 5-A", "with no label the visible text is the name");
  assert.equal(unnamed.violations.length, 0, unnamed.violations.join("\n"));
  console.log("SelectMenu a11y ok");
} finally {
  console.error = consoleError;
  await rm(dir, { recursive: true, force: true });
}
