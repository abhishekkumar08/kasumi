# Changelog

## Unreleased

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

- Marked `@mw/ui` as an internal workspace package.
- Removed stale publishing configuration, examples, and documentation for deleted components.
- Kept the application shell, theme, feedback components, maintained primitives, and named `SupportChatbot` export.
- Added real lint, typecheck, and library-build verification.
