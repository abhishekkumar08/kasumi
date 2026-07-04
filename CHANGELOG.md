# Changelog

All notable changes to Kasumi UI (霞) will be documented in this file.

**Kasumi** - Misty glassmorphism design system

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-XX

### 🎉 Initial Release

#### ✨ Added

**Foundation Components**
- `GlassButton` - Button with ripple animation and multiple variants
- `IconButton` - Circular icon button with hover rotation
- `FloatingActionButton` - FAB with floating animation
- `ButtonGroup` - Segmented control with sliding indicator

**Input Components**
- `GlassInput` - Text input with floating label animation
- `GlassTextarea` - Multi-line input with auto-resize
- `GlassSwitch` - Toggle switch with liquid morphing

**Card Components**
- `GlassCard` - Base card with glassmorphism effect
- `InteractiveCard` - Card with 3D tilt on hover
- `StatsCard` - Statistics card with trend indicators

**Typography**
- `GlowHeading` - Headings with gradient and glow
- `GradientText` - Text with animated gradients

**Badges**
- `GlassBadge` - Status badges with variants
- `PulseBadge` - Notification badge with pulse animation

**Navigation**
- `GlassNavbar` - Top navigation with scroll blur
- `BottomNavBar` - Mobile bottom navigation
- `SideNavDrawer` - Drawer with swipe-to-close
- `TabBar` - Tabs with liquid sliding indicator

**Feedback Components**
- `GlassModal` - Modal with backdrop blur
- `Toast` - Notification toast with auto-dismiss
- `AlertDialog` - Confirmation dialogs
- `LiquidSpinner` - Morphing loader animation
- `ProgressBar` - Animated progress indicator

**Gestures & Animations**
- `useSwipe` - Swipe gesture detection hook
- `useDrag` - Drag gesture with snap points
- `useLongPress` - Long press detection
- `useReducedMotion` - Accessibility hook
- `useGlass` - Glass variant utility hook

**Theme System**
- Dark glassmorphism color palette
- 5 accent colors (violet, cyan, emerald, rose, amber)
- Glass variants (base, elevated, modal, subtle)
- Animation timing functions (liquid, spring, bounce)
- Pre-configured Tailwind theme

#### 📚 Documentation
- Comprehensive README with quick start guide
- Detailed USAGE.md with API documentation
- SETUP.md with framework integration guides
- JSDoc type annotations for all components

#### ⚡ Performance
- Bundle size < 80KB gzipped
- Tree-shakeable exports
- GPU-accelerated animations
- Code-splitting ready

#### ♿ Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader friendly
- `prefers-reduced-motion` support
- Proper ARIA labels

---

## [Unreleased]

### 🚧 Planned

**Additional Components**
- `GlassTable` - Data table with glass rows
- `GlassDropdown` - Dropdown menu
- `Breadcrumbs` - Navigation breadcrumbs
- `Stepper` - Multi-step progress indicator
- `Tooltip` - Hover tooltips
- `Avatar` - User avatar component
- `FileUpload` - Drag-drop file upload

**Enhancements**
- TypeScript migration
- Storybook documentation
- More animation presets
- Theme customization API
- Component composition utilities

**Integrations**
- React Hook Form support
- Formik integration
- Zod validation examples

---

## Version History

### Version Numbering

- **Major (X.0.0)**: Breaking changes
- **Minor (0.X.0)**: New features, backward compatible
- **Patch (0.0.X)**: Bug fixes, backward compatible

### Supported Versions

| Version | Supported | Release Date | End of Support |
|---------|-----------|--------------|----------------|
| 1.0.x   | ✅ Yes    | 2025-01-XX   | TBD            |

---

## Upgrade Guides

### Upgrading to 1.x.x

Initial release - no upgrade path needed.

---

## Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Reporting Issues

Found a bug? Please check existing issues first, then create a new one with:
- Glass UI version
- React version
- Framework (Vite, Next.js, etc.)
- Minimal reproduction code
- Expected vs actual behavior

### Feature Requests

Have an idea? Open a discussion or issue with:
- Use case description
- Proposed API
- Alternative solutions considered

---

## Credits

Kasumi UI is built with:
- [React](https://react.dev/) - UI library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Lucide React](https://lucide.dev/) - Icon library

---

## License

MIT © Kasumi UI Team

For full license text, see [LICENSE](./LICENSE) file.

