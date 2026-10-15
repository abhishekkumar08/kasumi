import { glassColors } from "./src/theme/colors.js";
import { semanticSpacing } from "./src/theme/spacing.js";

export const sharedTailwindConfig = {
  darkMode: "class",
  theme: {
    extend: {
      spacing: semanticSpacing,
      colors: {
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
        },

        warning: {
          ...glassColors.semantic.warning,
          DEFAULT: glassColors.semantic.warning[500],
        },

        error: {
          ...glassColors.semantic.error,
          DEFAULT: glassColors.semantic.error[500],
        },

        info: {
          ...glassColors.semantic.info,
          DEFAULT: glassColors.semantic.info[500],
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
        liquid: "cubic-bezier(0.23, 1, 0.32, 1)",
        spring: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "bounce-custom": "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
        smooth: "cubic-bezier(0.4, 0.0, 0.2, 1)",
      },

      transitionDuration: {
        250: "250ms",
        350: "350ms",
        450: "450ms",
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
  plugins: [],
};
