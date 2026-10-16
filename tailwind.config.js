import plugin from "tailwindcss/plugin";
import { semanticSpacing } from "./src/theme/spacing.js";
import {
  color,
  elevation,
  fontFamily,
  glass,
  motion,
  radius,
  typography,
  zIndex,
} from "./src/theme/tokens.js";

const channel = (name) => `rgb(var(--mw-${name}) / <alpha-value>)`;

function themeVars(mode) {
  const vars = {};
  for (const [k, v] of Object.entries(color[mode])) vars[`--mw-${k}`] = v;
  for (const [tone, modes] of Object.entries(color.status))
    for (const [k, v] of Object.entries(modes[mode]))
      vars[`--mw-${tone}-${k}`] = v;
  for (const [k, v] of Object.entries(elevation[mode]))
    vars[`--mw-shadow-${k}`] = v;
  for (const [k, v] of Object.entries(glass[mode])) vars[`--mw-glass-${k}`] = v;
  return vars;
}

const roleColors = Object.fromEntries(
  Object.keys(color.light).map((k) => [k, channel(k)])
);

const statusRole = (tone) =>
  Object.fromEntries(
    ["subtle", "fg", "line", "emphasis"].map((k) => [
      k,
      channel(`${tone}-${k}`),
    ])
  );

const tokensPlugin = plugin(({ addBase, addUtilities }) => {
  addBase({
    // color-scheme tells the browser to draw native controls, scrollbars and
    // pickers for the active theme — without it they stay light in dark mode.
    ":root": { ...themeVars("light"), colorScheme: "light" },
    ".dark": { ...themeVars("dark"), colorScheme: "dark" },
    // ::backdrop sits outside the document tree, so older engines don't let it
    // inherit the custom properties; the scrim value is written in directly.
    "dialog::backdrop": { backgroundColor: `rgb(${color.light.scrim} / 0.6)` },
    ".dark dialog::backdrop": {
      backgroundColor: `rgb(${color.dark.scrim} / 0.7)`,
    },
    body: {
      backgroundColor: "rgb(var(--mw-canvas))",
      color: "rgb(var(--mw-fg))",
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
    },
    "h1, h2, h3, h4, h5, h6": { letterSpacing: "-0.02em" },
    "@media (prefers-reduced-motion: reduce)": {
      "*, *::before, *::after": {
        animationDuration: "0.01ms !important",
        animationIterationCount: "1 !important",
        // 0s, not the common 0.01ms: CSS's initial transition-property is
        // `all`, so a non-zero duration here gave every element a colour
        // transition — and a node styled before the stylesheet arrived
        // could stay stuck on the browser's default black.
        transitionDuration: "0s !important",
        scrollBehavior: "auto !important",
      },
    },
  });
  addUtilities({
    ".focus-ring:focus-visible": {
      outline: "2px solid rgb(var(--mw-focus))",
      outlineOffset: "2px",
    },
    ".focus-ring:focus:not(:focus-visible)": { outline: "none" },
    ".surface-glass": {
      backgroundColor: "var(--mw-glass-bg)",
      border: "1px solid var(--mw-glass-border)",
      boxShadow: "var(--mw-glass-shadow)",
      backdropFilter: "blur(18px) saturate(140%)",
      "-webkit-backdrop-filter": "blur(18px) saturate(140%)",
    },
    ".surface-glass-interactive": {
      transition: `background-color ${motion.duration.slow} ${motion.easing.standard}, border-color ${motion.duration.slow} ${motion.easing.standard}, box-shadow ${motion.duration.slow} ${motion.easing.standard}, transform ${motion.duration.slow} ${motion.easing.standard}`,
    },
    ".surface-glass-interactive:hover": {
      backgroundColor: "var(--mw-glass-bg-hover)",
      borderColor: "var(--mw-glass-border-hover)",
      boxShadow: "var(--mw-glass-shadow-hover)",
      transform: "translateY(-2px)",
    },
  });
});

export const sharedTailwindConfig = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily,
      spacing: semanticSpacing,
      fontSize: Object.fromEntries(
        Object.entries(typography).map(
          ([k, [size, lineHeight, fontWeight, letterSpacing]]) => [
            k,
            [size, { lineHeight, fontWeight, letterSpacing }],
          ]
        )
      ),
      borderRadius: radius,
      zIndex,
      transitionDuration: motion.duration,
      transitionTimingFunction: motion.easing,
      colors: {
        ...roleColors,
        success: statusRole("success"),
        warning: statusRole("warning"),
        error: statusRole("error"),
        info: statusRole("info"),
      },
      boxShadow: {
        raised: "var(--mw-shadow-raised)",
        overlay: "var(--mw-shadow-overlay)",
        modal: "var(--mw-shadow-modal)",
      },
      animation: {
        "liquid-morph": "liquid-morph 8s ease-in-out infinite",
        "fade-in-up": `fade-in-up ${motion.duration.slow} ${motion.easing.emphasized}`,
      },
      keyframes: {
        "liquid-morph": {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [tokensPlugin],
};
