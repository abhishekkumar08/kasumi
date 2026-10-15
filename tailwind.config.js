import plugin from "tailwindcss/plugin";
import { glassColors } from "./src/theme/colors.js";
import { semanticSpacing } from "./src/theme/spacing.js";
import {
  color,
  elevation,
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
    },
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
      transitionDuration: {
        ...motion.duration,
        250: "250ms",
        350: "350ms",
        450: "450ms",
      },
      colors: {
        ...roleColors,
        glass: glassColors.glass,
        glow: glassColors.glow,
        dark: glassColors.dark,
        light: glassColors.light,

        primary: {
          ...glassColors.primary.emerald,
          DEFAULT: glassColors.primary.emerald[500],
        },

        secondary: {
          ...glassColors.primary.cyan,
          DEFAULT: glassColors.primary.cyan[500],
        },

        success: {
          ...glassColors.semantic.success,
          DEFAULT: glassColors.semantic.success[500],
          ...statusRole("success"),
        },

        warning: {
          ...glassColors.semantic.warning,
          DEFAULT: glassColors.semantic.warning[500],
          ...statusRole("warning"),
        },

        error: {
          ...glassColors.semantic.error,
          DEFAULT: glassColors.semantic.error[500],
          ...statusRole("error"),
        },

        info: {
          ...glassColors.semantic.info,
          DEFAULT: glassColors.semantic.info[500],
          ...statusRole("info"),
        },
      },

      backdropBlur: {
        xs: "2px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
      },

      backdropSaturate: {
        0: "0",
        50: ".5",
        100: "1",
        150: "1.5",
        180: "1.8",
        200: "2",
      },

      boxShadow: {
        raised: "var(--mw-shadow-raised)",
        overlay: "var(--mw-shadow-overlay)",
        modal: "var(--mw-shadow-modal)",
        "glass-sm":
          "0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        glass:
          "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        "glass-lg":
          "0 12px 48px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 2px 4px rgba(255, 255, 255, 0.1)",
        "glass-xl":
          "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 2px 6px rgba(255, 255, 255, 0.15)",
        "glow-violet":
          "0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.15)",
        "glow-violet-strong":
          "0 0 30px rgba(139, 92, 246, 0.5), 0 0 60px rgba(139, 92, 246, 0.25)",
        "glow-cyan":
          "0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(34, 211, 238, 0.15)",
        "glow-emerald":
          "0 0 20px rgba(16, 185, 129, 0.3), 0 0 40px rgba(16, 185, 129, 0.15)",
        "glow-rose":
          "0 0 20px rgba(244, 63, 94, 0.3), 0 0 40px rgba(244, 63, 94, 0.15)",
        "glow-amber":
          "0 0 20px rgba(251, 191, 36, 0.3), 0 0 40px rgba(251, 191, 36, 0.15)",
      },

      transitionTimingFunction: {
        ...motion.easing,
        liquid: "cubic-bezier(0.23, 1, 0.32, 1)",
        spring: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "bounce-custom": "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
        smooth: "cubic-bezier(0.4, 0.0, 0.2, 1)",
      },

      animation: {
        shimmer: "shimmer 2s infinite linear",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "liquid-morph": "liquid-morph 8s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        ripple: "ripple 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
        "fade-in-up": "fade-in-up 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
        "fade-in-down": "fade-in-down 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
        "scale-in": "scale-in 0.25s cubic-bezier(0.23, 1, 0.32, 1)",
        "slide-in-left": "slide-in-left 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
        "slide-in-right": "slide-in-right 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },

      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.8", filter: "brightness(1.2)" },
        },
        "liquid-morph": {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        ripple: {
          "0%": { transform: "scale(0)", opacity: "0.6" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          from: { opacity: "0", transform: "translateY(-20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-100%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(100%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow:
              "0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.15)",
          },
          "50%": {
            boxShadow:
              "0 0 30px rgba(139, 92, 246, 0.5), 0 0 60px rgba(139, 92, 246, 0.25)",
          },
        },
      },
    },
  },
  plugins: [tokensPlugin],
};
