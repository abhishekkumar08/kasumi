# @mw/ui

Internal UI package for the MoneyWise monorepo. Applications consume its source through npm workspaces; it is not published to a registry.

## Usage

```jsx
import { AppLayout, Button, Card, SupportChatbot, ThemeProvider } from "@mw/ui";
import "@mw/ui/styles/glass";
```

The package also exports `@mw/ui/components`, `@mw/ui/theme`, the shared Tailwind configuration, and the maintained style entry points declared in `package.json`.

## Maintained Surface

- Application shell: `AppLayout`, `TopBar`, `BottomBar`, `Sidebar`, `BottomNav`, `AppSwitcher`, `UserMenu`
- Feedback: `ErrorBoundary`, loading states, `EmptyState`, `NotificationProvider`, `useNotifications`, `SupportChatbot`
- Primitives: `Button`, `Input`, `Select`, `Textarea`, `Badge`, `Card` and its composition helpers
- Theme: `ThemeProvider`, `useTheme`

`SupportChatbot` is a named export used by Host, Deals, and Tax Filing.

## Verification

```bash
npm run lint --workspace=@mw/ui
npm run type-check --workspace=@mw/ui
npm run build --workspace=@mw/ui
```
