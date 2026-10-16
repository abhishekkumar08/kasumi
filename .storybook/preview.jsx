import "@fontsource-variable/inter";
import "./preview.css";
import { MemoryRouter } from "react-router-dom";
import { NotificationProvider, ThemeProvider } from "../src/index.js";

// Toolbar globals drive the same classes the apps use: `dark` and `glass` on
// <html>. ThemeProvider reads its storage first, so it is seeded and re-keyed
// whenever a global changes.
function withMoneyWise(Story, context) {
  const { theme, material } = context.globals;
  try {
    localStorage.setItem("kasumi-theme", theme);
    localStorage.setItem("kasumi-theme-material", material);
  } catch {
    // Storage blocked: the provider falls back to its defaults below.
  }
  return (
    <ThemeProvider key={`${theme}-${material}`} defaultTheme={theme} defaultMaterial={material}>
      <MemoryRouter>
        <NotificationProvider>
          <div className="material-canvas min-h-screen p-6 text-fg">
            <Story />
          </div>
        </NotificationProvider>
      </MemoryRouter>
    </ThemeProvider>
  );
}

/** @type {import("@storybook/react-vite").Preview} */
export default {
  decorators: [withMoneyWise],
  globalTypes: {
    theme: {
      description: "Colour theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
    material: {
      description: "Surface material",
      toolbar: {
        title: "Material",
        icon: "paintbrush",
        items: [
          { value: "glass", title: "Glass" },
          { value: "solid", title: "Solid" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light", material: "glass" },
  parameters: {
    docs: {
      // Component JSDoc carries type-only tags (@param {Parameters<typeof
      // import(...)>[0]}) for the type checker; they aren't prose, and the
      // Markdown renderer reads "<typeof ...>" as an HTML tag.
      extractComponentDescription: (component) =>
        (component?.__docgenInfo?.description ?? "")
          .split("\n")
          .filter((line) => !line.trim().startsWith("@"))
          .join("\n")
          .trim(),
    },
    layout: "fullscreen",
    controls: { expanded: true },
    options: {
      storySort: {
        order: ["Introduction", "Foundations", "Actions", "Forms", "Navigation", "Data display", "Feedback", "Overlays", "Layout"],
      },
    },
  },
  tags: ["autodocs"],
};
