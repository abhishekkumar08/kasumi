# @ya/ui

Yet Another UI - A glassmorphism design system with liquid animations for React applications.

Formerly known as **Kasumi** (霞, Japanese for "mist"), this design system brings a dreamy, misty aesthetic to your applications.

## Features

- Glassmorphism components with blur effects
- Dark/Light theme support
- Liquid animations and micro-interactions
- Gesture-based interactions
- Accessible by default
- Tailwind CSS integration

## Installation

```bash
npm install @ya/ui
```

## Usage

```jsx
import { ThemeProvider, Button, Card } from '@ya/ui';
import '@ya/ui/styles';

function App() {
  return (
    <ThemeProvider>
      <Card glass>
        <h1>Hello, Yet Another!</h1>
        <Button variant="primary">Get Started</Button>
      </Card>
    </ThemeProvider>
  );
}
```

## Components

### Layout
- `AppLayout` - Main application layout with sidebar
- `PageHeader` - Consistent page headers
- `Card` - Glass-effect card containers

### Inputs
- `Button` - Various button styles
- `Input` - Text inputs with validation
- `Select` - Dropdown selections

### Feedback
- `LoadingSpinner` - Loading states
- `LoadingPage` - Full page loading
- `EmptyState` - Empty content placeholders
- `ErrorBoundary` - Error handling wrapper

### Navigation
- `Sidebar` - Collapsible navigation sidebar
- `BottomNav` - Mobile bottom navigation
- `ThemeToggle` - Dark/Light mode switcher

### Animations
- `AnimatedCard` - Cards with enter animations
- `AnimatedList` - Staggered list animations
- `PageTransition` - Page transition effects

## Tailwind Integration

Extend your Tailwind config with our theme:

```js
// tailwind.config.js
import { sharedTailwindConfig } from '@ya/ui/tailwind-config';

export default {
  ...sharedTailwindConfig,
  content: [
    './src/**/*.{js,jsx}',
    './node_modules/@ya/ui/src/**/*.{js,jsx}',
  ],
};
```

## Storybook

Run Storybook to explore all components:

```bash
npm run storybook
```

## License

MIT
