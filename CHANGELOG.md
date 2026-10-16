# Changelog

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
