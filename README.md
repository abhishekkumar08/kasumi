# @mw/ui

The MoneyWise design system. Applications consume its source through npm workspaces; it is not published.

```jsx
import { Button, Card, Modal, ThemeProvider } from "@mw/ui";
```

Every app's `tailwind.config` spreads `sharedTailwindConfig` from `@mw/ui/tailwind-config` — that is what
brings in the tokens. Do not override `plugins` without spreading `sharedTailwindConfig.plugins`.

| Doc                         | What                                                                                                            |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `TOKENS.md`                 | colour roles, type, radius, elevation, z-index, motion                                                          |
| `SPACING.md`                | the 4/8 spacing scale                                                                                           |
| `THEMING.md`                | `ThemeProvider`, `useTheme`                                                                                     |
| `/design-system` (host app) | live gallery of everything below, both themes                                                                   |
| Storybook                   | `npm run storybook --workspace @mw/ui` → http://localhost:6006; theme + material toolbar, Docs pages with props |

## Components

| Group      | Components                                                                                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions    | `Button`, `IconButton`                                                                                                                                     |
| Forms      | `FormField`, `Input` / `Select` / `Textarea` (with `leading` / `trailing` slots), `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `DateRange`, `FileDropzone` |
| Surfaces   | `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; `variant="glass"`)                                                    |
| Data       | `Table` (+ parts), `Stat`, `StatCard`, `Progress`, `Badge`, `Avatar`                                                                                       |
| Charts     | `useChartTheme()` (series, grid, axis, cursor colours for recharts), `ChartTooltip`, `ChartLegendLabel`                                                    |
| Navigation | `Tabs`, `SegmentedControl`, `Pagination`, `Menu`, `Disclosure`, `AppLayout`, `Sidebar`, `BottomBar`, `MobileTopBar`, `AppSwitcher`, `UserMenu`             |
| Overlays   | `Modal`, `Popover`, `Tooltip`, `NotificationProvider` / `useNotifications` (toasts, confirm, prompt)                                                       |
| Feedback   | `Alert`, `EmptyState`, `ErrorState`, `Spinner`, `Skeleton`, `Loading*`, `ErrorBoundary`, `SupportChatbot`                                                  |
| Auth       | `AuthShell`, `CredentialsForm`, `AlreadySignedIn`, `ThemeChoice`                                                                                           |
| Helpers    | `cn`, `COMPONENT_COPY`, `SUPPORT_COPY`                                                                                                                     |

Rules every component follows: tokens only, `className` overridable via `cn()`, keyboard-operable,
visible `focus-ring`, works in light and dark and in both materials, user-visible strings in `src/constants/`.

## Verification

```bash
npm run lint --workspace=@mw/ui
node packages/ui/src/utils/cn.check.mjs
node scripts/ds-adoption.mjs
node scripts/glass-contrast.mjs --strict
npm run build-storybook --workspace @mw/ui
```

## Guardrails

- **Lint:** every app's ESLint config spreads `designSystemGuard` from `@mw/ui/eslint`, so a raw
  `<button>`, `<input>` (file inputs included), `<select>`, `<textarea>`, `<table>`, `<dialog>` or
  `<details>` fails lint and names the component to use. Hidden inputs, spread-only inputs and the
  `designSystem/` gallery are exempt.
- **Adoption:** `scripts/ds-adoption.mjs` also counts hand-built uploads, `width: %` bars,
  `aria-pressed` toggle groups, `<details>` and hex chart colours as raw primitives.
- **Pre-commit:** `.husky/pre-commit` runs `node scripts/ds-adoption.mjs --min 90`; a commit that
  drops primitive adoption below 90% is blocked.
- **Glass contrast:** pre-commit also runs `node scripts/glass-contrast.mjs --strict`, and the route
  matrix takes `E2E_PIXEL_CONTRAST=1` to measure rendered contrast behind every text node (see
  `TOKENS.md`, "Materials").
