import { useState } from "react";
import {
  BrandLogo,
  Button,
  Card,
  CardContent,
  Checkbox,
  ColorSwatches,
  Input,
  Progress,
  Switch,
  TextLink,
  ThemeProvider,
  TopNav,
  useBrand,
  useTheme,
} from "../src/index.js";

export default { title: "Foundations/Brand" };

const PRESETS = [
  { value: "#1d4ed8", label: "Blue" },
  { value: "#e11d48", label: "Rose" },
  { value: "#ffd500", label: "Yellow" },
  { value: "#00ff00", label: "Green" },
  { value: "#7c3aed", label: "Violet" },
  { value: "#f97316", label: "Orange" },
  { value: "#0f172a", label: "Ink" },
];

const mark = (fill, ink, name) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="32" viewBox="0 0 160 32"><rect width="32" height="32" rx="8" fill="${fill}"/><text x="42" y="22" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="${ink}">${name}</text></svg>`
  )}`;

function Report() {
  const { report, colors } = useBrand();
  if (!report || !colors) return null;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {Object.entries(colors.color).map(([role, value]) => (
          <div key={role} className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-control border border-line" style={{ backgroundColor: `rgb(${value})` }} />
            <span className="font-mono text-caption text-fg-muted">{role}</span>
          </div>
        ))}
      </div>
      {report.adjustments.length === 0 ? (
        <p className="text-body text-fg-muted">Every role uses the accent as given ({report.input}).</p>
      ) : (
        <ul className="space-y-1 text-body text-fg-muted">
          {report.adjustments.map((a) => (
            <li key={a.role}>
              <span className="font-mono text-fg">{a.role}</span> {a.from} → {a.to}: {a.reason}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Preview() {
  const [on, setOn] = useState(true);
  const [checked, setChecked] = useState(true);
  return (
    <div className="space-y-6">
      <TopNav
        brand={<BrandLogo alt="" />}
        items={[
          { label: "Overview", href: "#", active: true },
          { label: "Customers", href: "#" },
          { label: "Reports", href: "#" },
        ]}
        actions={<Button size="sm">New</Button>}
      />
      <Card>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
          <Input label="Focus me" placeholder="Tab here to see the focus ring" />
          <div className="flex flex-wrap items-center gap-6">
            <Switch checked={on} onChange={setOn} label="Notifications" />
            <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} label="Remember me" />
          </div>
          <Progress value={64} label="Onboarding" showValue />
          <p className="text-body text-fg">
            Read the <TextLink href="#">billing guide</TextLink> for details.
          </p>
        </CardContent>
      </Card>
      <Report />
    </div>
  );
}

function Branded() {
  const outer = useTheme();
  const [accent, setAccent] = useState("#1d4ed8");
  const [name, setName] = useState("Northwind");
  const [withLogo, setWithLogo] = useState(true);
  const brand = {
    accent,
    name,
    logoLight: withLogo ? mark(accent, "#0f172a", name) : null,
    logoDark: withLogo ? mark(accent, "#f8fafc", name) : null,
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-6">
        <ColorSwatches label="Brand accent" colors={PRESETS} value={accent} onChange={setAccent} allowCustom />
        <Input label="Company name" value={name} onChange={(e) => setName(e.target.value)} className="w-48" />
        <Switch checked={withLogo} onChange={setWithLogo} label="Logo (off: name as text)" />
      </div>
      <ThemeProvider
        brand={brand}
        defaultTheme={outer.theme}
        defaultMaterial={outer.material}
        defaultPalette={outer.palette}
      >
        <Preview />
      </ThemeProvider>
    </div>
  );
}

export const ColourPicker = { name: "Colour picker", render: () => <Branded /> };
