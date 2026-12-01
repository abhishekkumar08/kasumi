# Kasumi theming

`@kasumi/ui` provides a light/dark theme context for workspace applications.

## Provider

Wrap the application once at its root:

```jsx
import { ThemeProvider } from "@kasumi/ui";

export function Root() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="moneywise-theme">
      <App />
    </ThemeProvider>
  );
}
```

`defaultTheme` accepts `"light"` or `"dark"`. The selected value is stored in `localStorage`, and the provider applies both `light`/`dark` and `kasumi-theme-light`/`kasumi-theme-dark` classes for compatibility with existing application styles.

## Hook

```jsx
import { useTheme } from "@kasumi/ui";

export function ThemeAction() {
  const { theme, isDark, setTheme, toggleTheme } = useTheme();

  return <button onClick={toggleTheme}>{isDark ? "Light" : "Dark"}</button>;
}
```

The hook returns `theme`, `isDark`, `setTheme`, `toggleTheme`, `material`, `setMaterial`, `palette` and `setPalette`.

## Palettes

A palette is a named colour set over one mode: `ace`, `pastel`, `aurora`, `one-dark-pro`, `slate`, `teal`
(`palettes` in `@kasumi/ui/theme`). Picking one sets `data-palette` on `<html>` and fixes the
theme to the palette's mode; `setTheme("light" | "dark")` leaves the palette.

```jsx
<ThemeProvider defaultPalette="ace" storageKey="acelab-theme">
  <App />
</ThemeProvider>

<PaletteChoice label="Theme" includeModes lightLabel="Light" darkLabel="Dark" />
```

The choice is stored under `${storageKey}-palette`. Each palette overrides only the roles it
lists; everything else comes from its mode. In glass, a palette keeps its own text roles
(`glassKeeps`) and glow (`ambient`), and `glassColor` can override roles in glass only.
`scripts/contrast.mjs` gates every palette in both materials, like the base themes: text 4.5:1
(toasts and other floating layers also with pure white or black behind them), and component
boundaries (`line-control`, the focus ring) and chart series 3:1. A palette that sets its own
surfaces sets its own `line-control` too (`line-strong` nudged in OKLCH until it clears 3:1).

Fonts are CSS variables with Inter as the fallback: set `--mw-font-sans`, `--mw-font-display`
and `--mw-font-mono` on `:root` to swap them.

## Brand (white-label)

One install can show a different company's colours, logo and name. Pass `brand` to
`ThemeProvider`; changing it recolours the page in place, with no reload and no flash.

```jsx
<ThemeProvider
  storageKey="app-theme"
  brand={{ accent: "#1d4ed8", name: "Northwind", logoLight: "/logo.svg", logoDark: "/logo-dark.svg" }}
>
  <AppLayout appName="Northwind" logo={<BrandLogo alt="" />} navigation={nav} />
</ThemeProvider>
```

Every field is optional. `accent` is a hex colour (`#1d4ed8` or `#abc`). Anything else is
ignored and Kasumi's own accent stays (check it first with `isHexColor`). Only the accent roles
change: `accent`, `accent-hover`, `accent-pressed`, `accent-subtle`, `accent-fg`,
`fg-on-accent` and `focus`. Surfaces, text, status colours and the neutral control boundary
`line-control` stay the theme's, so inputs and switch tracks keep 3:1 under any brand (a focused
input takes the brand's `focus`, itself gated at 3:1).

| Need | Use |
| --- | --- |
| The brand in a component | `useBrand()`: `name`, `logo` (the active mode's), `logoLight`, `logoDark`, `accent`, `colors`, `report`. Every field is null without a brand. |
| A logo slot | `<BrandLogo />`: the logo, or the name as text when there is no logo or it fails to load. Fits `AppLayout`/`Sidebar`/`MobileTopBar` `logo` and `TopNav` `brand`. Pass `alt=""` when the name is shown beside it. |
| The colours without React | `createBrandPalette({ accent, mode, palette })` |
| No flash on a server-rendered first paint | `brandCss({ accent, palette })` returns the same CSS the provider injects. Put it in a `<style>` in `<head>`. |

**Contrast.** `createBrandPalette` checks each role with the model `scripts/contrast.mjs` uses.
It composites over the canvas, the glows and the blobs, in both solid and glass:

| Role | Must clear |
| --- | --- |
| `fg-on-accent` on `accent`, hover and pressed | 4.5:1 |
| `accent-fg` on a card, the page, a glass card and a selected row | 4.5:1 |
| `fg` / `fg-muted` on `accent-subtle` (active and selected rows) | 4.5:1 |
| `accent` and `focus` against a card, the page and a glass card | 3:1 |

The text on the accent is white or the theme's ink, whichever needs the smaller change. A role
that fails has its OKLCH lightness nudged in 0.005 steps, by the smallest amount that passes;
hue and chroma stay the brand's. `report.adjustments` lists each role that moved, with `from`,
`to` and the ratios that failed. For example, `#ffd500` in light mode becomes `#907800`, because
yellow is 1.2:1 against a white card. `npm run check` runs `src/theme/brand.check.mjs`, which
gates 57 accents over light, dark and every palette, in both materials.

**With palettes, modes and glass.** Without a palette, the provider generates both modes, so
`toggleTheme` keeps the brand. With a palette, the brand is generated against that palette's
own surfaces. In glass, `accent-subtle` is the accent under the material's own alpha, or the
glass neutral if that fails. The CSS is `:root` rules marked `!important`, so it wins over
theme, material and palette rules. A nested `.dark` subtree keeps Kasumi's own accent.
`--mw-accent-pressed` exists only with a brand: there is no Tailwind class for it.
