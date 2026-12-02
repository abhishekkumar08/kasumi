/**
 * Named palettes: a whole colour scheme for one mode, chosen with
 * `<ThemeProvider palette="ace">` (or `setPalette`). A palette fixes light or
 * dark, and overrides any colour role, status tone or chart series of that
 * mode; anything it leaves out comes from the mode's own values. The materials
 * still apply on top (glass makes surfaces translucent), except that a
 * palette's own text colours are kept in glass too.
 *
 * Every palette goes through the same contrast gate as light and dark
 * (`scripts/contrast.mjs`), in both materials.
 */
import { completePalette } from "./tokens.js";
import ace from "./palettes/ace.js";
import aurora from "./palettes/aurora.js";
import oneDarkPro from "./palettes/one-dark-pro.js";
import pastel from "./palettes/pastel.js";
import slate from "./palettes/slate.js";
import teal from "./palettes/teal.js";

export const palettes = { ace, pastel, aurora, "one-dark-pro": oneDarkPro, slate, teal };

/** One palette's colours, completed from its mode. */
export const resolvePalette = (id) => completePalette(palettes[id]);
