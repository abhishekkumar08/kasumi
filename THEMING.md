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

The hook returns `theme`, `isDark`, `setTheme`, and `toggleTheme`.
