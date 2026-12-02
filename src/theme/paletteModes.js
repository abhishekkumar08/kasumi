// Which mode each palette fixes. ThemeProvider reads this instead of the palette
// data, so a page using one palette does not load the other five.
// palettes.check.mjs keeps it equal to the palettes themselves.
export const paletteModes = {
  ace: "dark",
  pastel: "light",
  aurora: "dark",
  "one-dark-pro": "dark",
  slate: "dark",
  teal: "light",
};

/** @param {unknown} id @returns {id is keyof typeof paletteModes} */
export const isPalette = (id) => typeof id === "string" && id in paletteModes;
