// Flat-config block that keeps apps on @mw/ui: a raw interactive element
// lints as an error naming the component to use. Exceptions match
// scripts/ds-adoption.mjs — hidden/file inputs and spread-only inputs
// (react-dropzone's getInputProps) have no visible DS equivalent.
const REPLACEMENTS = {
  button: "Button or IconButton",
  select: "Select",
  textarea: "Textarea",
  table: "Table",
  dialog: "Modal",
};

const restricted = [
  ...Object.entries(REPLACEMENTS).map(([tag, component]) => ({
    selector: `JSXOpeningElement[name.name="${tag}"]`,
    message: `Use ${component} from @mw/ui instead of a raw <${tag}>.`,
  })),
  {
    selector:
      'JSXOpeningElement[name.name="input"]:not(:has(JSXAttribute[name.name="type"][value.value=/^(hidden|file)$/])):not(:has(JSXSpreadAttribute))',
    message:
      "Use Input, Checkbox, Radio or Switch from @mw/ui instead of a raw <input>.",
  },
];

export const designSystemGuard = {
  files: ["src/**/*.{js,jsx,ts,tsx}"],
  // The gallery renders raw elements on purpose, to compare against.
  ignores: ["src/**/designSystem/**"],
  rules: {
    "no-restricted-syntax": ["error", ...restricted],
  },
};
