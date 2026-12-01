# Changelog

## Unreleased

- Palettes: `slate` (dark: near-black neutral surfaces, one emerald accent) and `teal` (light: white
  panels on a pale grey canvas, one teal accent). Both are flat (`ambient: "none"`, no glow behind
  glass) and pass `npm run contrast` in both materials; `slate` brightens `fg`, `fg-muted`,
  `line-control` and `difficulty-hard` in glass only (`glassColor`). `PaletteId` includes both.
- New colour role `line-control` (`border-line-control`, `bg-line-control`): the boundary of every
  form control (Input, Select, Textarea, SelectMenu trigger, Checkbox, Radio, SegmentedControl and
  pill Tabs track, ChoiceGrid, ThemeChoice, the Switch track when off, the media Slider track). It is
  `line-strong` nudged darker (lighter in dark) in OKLCH until it clears 3:1 against a card, a glass
  card and a modal in both materials, every theme and palette; those boundaries were 1.3–2.4:1.
  Light `130 139 150`, dark `117 133 156`, ace `136 134 129`, pastel `137 133 150`, aurora
  `131 140 156`, one-dark-pro `137 143 156`. `line` and `line-muted` (dividers, card borders) and
  `line-strong` (outline buttons, chips, kbd) are unchanged. Brands leave it alone.
- Toasts: the error tone of `ace` and `aurora` and the info tone of `aurora` are a little lighter
  (`255 152 141`, `255 152 150`, `125 185 255`), so a toast stays 4.5:1 with pure white behind dark
  glass (were 3.8, 3.6 and 4.4:1).
- `npm run contrast` gates every table: the component-boundary (3:1) and floating-layer stress (4.5:1)
  tables now fail `--strict` too, and print each failing pair, like text and chart series.
- `ListRow`: `description` now sits 4px under a string title (it touched it before) and 8px under a node. A string `title` or `description` stays one line and truncates; a node (a link, badges) wraps, so a focus ring on a link title and a row of badges are no longer clipped. Covered by `src/components/list.check.mjs`.
- `Sidebar` takes `brand`: a block that replaces the logo and the app-name text, for apps whose brand is more than a name. `appName` still labels the landmark.
- `Card` and `CardContent` take `gap` (the `Stack` scale): children stack in a column with that gap, no wrapper div.
- New: layout primitives `Stack`, `Row` and `Grid` (gap from the spacing scale: 1, 2, 3, 4, 6, 8; `Grid`
  `cols` as a number or per breakpoint). Hook-free, ref-forwarding, polymorphic via `as`. Checked by
  `src/components/layout.check.mjs`.
- New: `animate-breathe` and `animate-breathe-soft`, a slow idle swell for living surfaces (opt-in;
  returns to rest; reduced motion plays it once). Tokens `motion.duration.breathe` (6s) and
  `motion.easing.breathe`.
- Docs: README leads with the system's idea, "Glass that breathes".
- `SelectMenu`: the trigger's accessible name now includes what it shows ("Class, Class 5-A", or the
  placeholder), so it passes axe `label-content-name-mismatch` (WCAG 2.5.3). Same props. Covered by
  `src/components/SelectMenu.a11y.check.mjs` (axe-core in jsdom), part of `npm run check`.
- Brand (white-label): `ThemeProvider` `brand={{ accent, logoLight, logoDark, name }}` recolours the
  accent roles at runtime, in both modes, both materials and on top of any palette, with no reload
  or flash. New: `useBrand()`, `BrandLogo` (logo, or the name as text), `createBrandPalette`
  (OKLCH, nudges lightness until 4.5:1 text and 3:1 UI pass, and reports what moved), `brandCss`
  (for a server-rendered `<head>`), `brandPalettes` and `isHexColor`. The contrast model moved from
  `scripts/contrast.mjs` into `src/theme/contrast.js`; the script's output is unchanged.
- `Slider` takes `variant="media"` (compact player bar: thin track, thumb on hover/focus, label as the
  accessible name), `onCommit` (fires on release) and `valueText`. The default field slider is unchanged.
- New: `Slider` (labelled range with a shown value, `format`) and `ColorSwatches` (swatch radio group,
  "transparent" swatch, optional native custom colour).
- `Popover` and `Menu` take `side="top"` (open above the trigger); `Menu` takes controlled `open` / `onOpenChange`.
- `Menu` items take `shortcut` (keys shown at the row end) and `checked` (a `menuitemcheckbox` with a tick).
- Phones: `StatCard` values scale to the card (13px–headline), `DonutGraph` sizes to the room left by
  its legend, `SegmentedControl` options share the width and wrap, `Amount` captions wrap narrower.
- New: `useMediaQuery(query)` — render one layout per screen size instead of hiding the other.
- New: `BarGraph` (columns or ranked rows, series, value labels, whole-row `onSelect`) and
  `DonutGraph` (share labels, clickable slices and legend). `recharts` is now a peer dependency.
- Lighter in Next.js apps: stateful modules are marked `"use client"` (server components can import
  the package), `sideEffects` lists only the font, and `cn()` no longer pulls in every colour token
  (`typography` has its own module).

- `SelectMenu` `label` / `hint` (the same field label as Input and Select); with no `size` it takes
  their form height, so it lines up beside them.
- `Amount` `caption`: a muted line under the figure (the amount in words, say).
- `Popover` (and so `Menu`, `SelectMenu`, `DateRangeSelect`) opens from the other edge of its trigger
  when the preferred side would run off the viewport.
- New: `SelectMenu`, a styled single-choice dropdown (search once the list is long, keyboard,
  `onCreate` for a "Create …" option; with it the search
  box always shows, labelled "Search or add new…"). `Select` draws its own chevron instead of the OS one.
- Overlays nested in glass (a menu inside a glass card or a modal) are opaque: a blurred ancestor
  disables their blur, so rows behind showed through.
- `formatClock` (and `Timer`) show `h:mm:ss` from an hour up. `Badge` passes extra props (title, data-*); `LevelCard` `titleAs`; `Calendar` caps at max-w-md.
- `PageHeader` titles use the `font-display` family (the sans face unless an app sets
  `--mw-font-display`). `PaletteChoice` takes `value` / `onChange` to run off an app's own store.
- `TopNav` `collapseBelow` ("md" | "lg" | "xl") and `fluid`; its folded menu keeps group headings.
- `Menu` items take `group` (labelled sections); link items pass only `href` or `to`, never both.
- `Popover` / `Menu` panels cap to the viewport and scroll.
- `CommandPalette` `search(query)` for the app's own ranking, `footer`, and per-command `tag` / `meta`;
  the empty message waits for a query when `search` is given.
- New for practice apps: `SplitView` (draggable divider; a switch on phones), `Calendar` (day
  statuses), `TextSizeControl`, `QuizOption` / `QuizQuestion`, `FileTree` (inline add/rename),
  `AchievementBadge`, `LevelCard`, `VoteBox`, `Timer` (+ `formatClock`), `TestResultList`,
  `EditorShell`. Stories under Practice.
- Palettes: `ace`, `pastel`, `aurora`, `one-dark-pro` over light/dark, via `ThemeProvider`
  `defaultPalette`, `useTheme().palette/setPalette` and the new `PaletteChoice`; contrast-gated in
  both materials. Storybook has a Palette toolbar.
- Tokens: `difficulty-easy/medium/hard` roles; `font-display` family; font families read
  `--mw-font-sans/display/mono` first.
- New: `Accordion` (single-open sections, real button headers, arrow keys between them).
- Fields take a `warning` (amber, described, not `aria-invalid`) — values OCR couldn't read.
- `Modal` caps to the viewport and scrolls its body, so footer actions stay on screen.
- `PageHeader` `eyebrow`, `size="display"`, `align="center"`; `SectionHeader` `align`;
  `CardDescription` `as`; `TopNav` `label`, shrinkable brand, no empty mobile menu; `BottomBar`
  is a named landmark ("<app> navigation"); `ListRow` puts `data-*` on its `<li>`; `Tabs` and
  `PageHeader` actions shrink inside flex rows instead of widening the page; `Avatar` initials
  split on `-_@.` too.
- New for the Kasumi-only expense app: `DateRangeSelect` (+ `dateRangeBounds`, `resolveDateRange`,
  `formatDateRange`), `LoadingState`, `Amount`, `Fieldset`, `ChoiceGrid`, `DescriptionList`,
  `TextLink`.
- `PageHeader` is inline by default (`variant="sticky"` for the old band) and takes `back`.
- Extended: Card `tone` / StatCard `tint`, Avatar `icon`/`emoji`/`tone`/`color`/`xl`, EmptyState
  `size`/`titleAs`/node icon, CardTitle and SectionHeader `icon`, Disclosure `leading`, Chip
  `onRemove`, IconButton `loading`, Progress `color`, ChartLegendLabel `color`, TableCell
  `description`.
- New: `Chip`, `Breadcrumb`, `BackLink`, `SectionHeader`, `List` / `ListRow`, `CommandPalette`,
  `InlineConfirm`, `CodeBlock`, `Code`, `Kbd`, `Prose`, `Figure`, `TableOfContents`, `LoadMore`,
  `TopNav` — the generic parts of the Lab app's UI, so Kasumi is its only source of components.
- Updated: Button/IconButton `xs` (32px); IconButton `pressed`; Input/Select `fieldSize`; Card
  `selected`; Tabs `variant="underline"`; Progress `steps`; Badge `size="count"`; Alert `inline`
  variant, `neutral` tone and `icon`; Menu items can be links.
- Tokens: `font-mono` (system monospace) and six `code-*` syntax roles, contrast-gated on a code
  block in every material and theme.
- Motion: one `animate-enter` (fade + 4px settle, 200ms, standard easing) on Card, Table, Alert,
  Empty/ErrorState, Modal, Popover, toasts and the mobile drawer. Removed the decorative
  `liquid-morph` and `fade-in-up` animations.
- Dark glass is frostier, after Apple's materials: 10% white surfaces, brighter rims, a top sheen,
  frosted-grey floating layers, vibrant secondary text. Light and solid unchanged.
- Fix: `Card variant="glass"` is a plain solid card in the solid material. It used to keep the
  glass tint, so glass cards nested in glass cards went grey in solid dark.

## 1.0.0 — Kasumi

- Moved out of the MoneyWise monorepo (`packages/ui`, history kept) into its own repo, renamed
  `@mw/ui` → `@kasumi/ui`. Installed by apps from a local folder (`file:`); not published.
- New entry points: `@kasumi/ui/vite` (dedupe React, allow the linked folder), `@kasumi/ui/font`,
  `kasumiContent` from `@kasumi/ui/tailwind-config`.
- The contrast gate moved here (`npm run contrast`); `npm run check` is the pre-commit hook.


## Unreleased

- Lighter in Next.js apps: stateful modules are marked `"use client"` (server components can import
  the package), `sideEffects` lists only the font, and `cn()` no longer pulls in every colour token
  (`typography` has its own module).

- Marked `@mw/ui` as an internal workspace package.
- Removed stale publishing configuration, examples, and documentation for deleted components.
- Kept the application shell, theme, feedback components, maintained primitives, and named `SupportChatbot` export.
- Added real lint, typecheck, and library-build verification.
