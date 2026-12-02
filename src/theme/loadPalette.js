const loaders = {
  ace: () => import("./palettes/ace.js"),
  pastel: () => import("./palettes/pastel.js"),
  aurora: () => import("./palettes/aurora.js"),
  "one-dark-pro": () => import("./palettes/one-dark-pro.js"),
  slate: () => import("./palettes/slate.js"),
  teal: () => import("./palettes/teal.js"),
};

/** One palette's data, in its own chunk. @param {keyof typeof loaders} id */
export const loadPalette = (id) => loaders[id]().then((m) => m.default);
