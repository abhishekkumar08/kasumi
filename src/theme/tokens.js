/**
 * Design tokens — the single source of truth for every visual decision.
 *
 * Two layers, the way Primer, Polaris and Carbon are built:
 *   1. `color.light` / `color.dark` hold semantic roles ("surface", "fg-muted"),
 *      never raw palette names. Components use only these.
 *   2. The Tailwind plugin in `tailwind.config.js` emits them as CSS variables on
 *      `:root` and `.dark`, so switching theme swaps values — no component ever
 *      writes `dark:`.
 *
 * Colours are stored as space-separated RGB channels so Tailwind's opacity
 * modifier still works (`bg-scrim/60`). Values that need their own alpha
 * (glass, shadows) are stored whole.
 */

const roles = {
  canvas: "page background",
  surface: "cards, panels, inputs",
  "surface-subtle": "row hover, inset areas",
  "surface-muted": "stronger fill: skeletons, secondary buttons",
  "surface-inverse": "tooltips, inverted chips",
  scrim: "modal backdrop (use with opacity)",
  fg: "primary text",
  "fg-muted": "secondary text — 4.5:1 or better on every surface",
  "fg-subtle": "placeholders, decorative icons — not for body text",
  "fg-inverse": "text on surface-inverse",
  "fg-on-accent": "text on accent",
  line: "default border",
  "line-muted": "dividers inside a surface",
  "line-strong": "input borders, emphasis",
  accent: "primary action fill",
  "accent-hover": "primary action hover",
  "accent-subtle": "selected / active background",
  "accent-fg": "accent-coloured text and icons",
  focus: "focus ring",
};

const status = (light, dark) => ({ light, dark });

// subtle = tinted background, fg = text on it, line = border, emphasis = solid
// fill. Emphasis carries white text in both themes, so every tone clears 4.5:1
// against white (emerald/sky/amber-700, rose-600).
const statusColors = {
  success: status(
    {
      subtle: "236 253 245",
      fg: "6 95 70",
      line: "167 243 208",
      emphasis: "4 120 87",
    },
    {
      subtle: "10 31 39",
      fg: "110 231 183",
      line: "11 51 51",
      emphasis: "4 120 87",
    }
  ),
  warning: status(
    {
      subtle: "255 251 235",
      fg: "146 64 14",
      line: "253 230 138",
      emphasis: "180 83 9",
    },
    {
      subtle: "37 24 26",
      fg: "252 211 77",
      line: "68 38 29",
      emphasis: "180 83 9",
    }
  ),
  error: status(
    {
      subtle: "255 241 242",
      fg: "190 18 60",
      line: "254 205 211",
      emphasis: "225 29 72",
    },
    {
      subtle: "39 16 35",
      fg: "253 164 175",
      line: "76 21 49",
      emphasis: "225 29 72",
    }
  ),
  info: status(
    {
      subtle: "240 249 255",
      fg: "3 105 161",
      line: "186 230 253",
      emphasis: "3 105 161",
    },
    {
      subtle: "12 33 54",
      fg: "125 211 252",
      line: "14 49 76",
      emphasis: "3 105 161",
    }
  ),
};

export const color = {
  roles,
  light: {
    canvas: "248 250 252",
    surface: "255 255 255",
    "surface-subtle": "248 250 252",
    "surface-muted": "241 245 249",
    "surface-inverse": "2 6 23",
    scrim: "2 6 23",
    fg: "2 6 23",
    // slate-600: ~7:1 on white, so muted text still clears 4.5:1 on tinted
    // and glass surfaces (slate-500 only cleared it on pure white).
    "fg-muted": "71 85 105",
    "fg-subtle": "148 163 184",
    "fg-inverse": "255 255 255",
    "fg-on-accent": "255 255 255",
    line: "226 232 240",
    "line-muted": "241 245 249",
    "line-strong": "203 213 225",
    accent: "2 6 23",
    "accent-hover": "30 41 59",
    "accent-subtle": "241 245 249",
    "accent-fg": "2 6 23",
    focus: "2 132 199",
  },
  dark: {
    canvas: "2 6 23",
    surface: "15 23 42",
    "surface-subtle": "23 32 51",
    "surface-muted": "30 41 59",
    "surface-inverse": "248 250 252",
    scrim: "0 0 0",
    fg: "255 255 255",
    "fg-muted": "148 163 184",
    "fg-subtle": "100 116 139",
    "fg-inverse": "2 6 23",
    "fg-on-accent": "2 6 23",
    line: "30 41 59",
    "line-muted": "23 32 51",
    "line-strong": "51 65 85",
    accent: "255 255 255",
    "accent-hover": "226 232 240",
    "accent-subtle": "30 41 59",
    "accent-fg": "255 255 255",
    focus: "56 189 248",
  },
  status: statusColors,
};

// Inter for headings too: a geometric brand face reads as marketing, a
// document face reads as a financial product. Apps load the files with
// `import "@fontsource-variable/inter"`, which registers "Inter Variable".
export const fontFamily = {
  sans: ["Inter Variable", "ui-sans-serif", "system-ui", "sans-serif"],
};

// [font-size, line-height, weight, tracking]
export const typography = {
  display: ["2.25rem", "2.75rem", "600", "-0.02em"],
  headline: ["1.75rem", "2.25rem", "600", "-0.02em"],
  "title-lg": ["1.375rem", "1.75rem", "600", "-0.01em"],
  title: ["1.125rem", "1.625rem", "600", "-0.01em"],
  "body-lg": ["1rem", "1.5rem", "400", "0"],
  body: ["0.875rem", "1.25rem", "400", "0"],
  label: ["0.875rem", "1.25rem", "500", "0"],
  caption: ["0.75rem", "1rem", "400", "0"],
};

export const radius = {
  control: "0.5rem",
  card: "0.75rem",
  overlay: "1rem",
  pill: "9999px",
};

export const elevation = {
  light: {
    raised: "0 1px 2px rgb(15 23 42 / 0.06), 0 1px 3px rgb(15 23 42 / 0.08)",
    overlay: "0 8px 24px rgb(15 23 42 / 0.12)",
    modal: "0 24px 48px rgb(15 23 42 / 0.18)",
  },
  dark: {
    raised: "0 1px 2px rgb(0 0 0 / 0.4)",
    overlay: "0 8px 24px rgb(0 0 0 / 0.5)",
    modal: "0 24px 48px rgb(0 0 0 / 0.6)",
  },
};

export const zIndex = {
  dropdown: "20",
  sticky: "30",
  overlay: "40",
  modal: "50",
  toast: "60",
  skip: "70",
};

export const motion = {
  duration: { fast: "120ms", base: "200ms", slow: "320ms" },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    emphasized: "cubic-bezier(0.3, 0, 0, 1)",
  },
};

// The suite's glass look, kept as an opt-in surface (`<Card variant="glass">`).
export const glass = {
  light: {
    bg: "rgb(255 255 255 / 0.78)",
    "bg-hover": "rgb(255 255 255 / 0.88)",
    border: "rgb(148 163 184 / 0.2)",
    "border-hover": "rgb(125 211 252 / 0.38)",
    shadow: "0 12px 30px rgb(15 23 42 / 0.08)",
    "shadow-hover": "0 16px 36px rgb(15 23 42 / 0.1)",
  },
  dark: {
    bg: "rgb(255 255 255 / 0.05)",
    "bg-hover": "rgb(255 255 255 / 0.08)",
    border: "rgb(255 255 255 / 0.1)",
    "border-hover": "rgb(255 255 255 / 0.15)",
    shadow: "0 8px 32px rgb(0 0 0 / 0.4)",
    "shadow-hover": "0 12px 40px rgb(0 0 0 / 0.5)",
  },
};
