// Type declarations for @kasumi/ui. The package is written in JSX; these give
// TypeScript callers prop checking and autocomplete. Keep in step with the
// component signatures in src/components.
import type {
  ButtonHTMLAttributes,
  ComponentType,
  ElementType,
  ForwardRefExoticComponent,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  RefAttributes,
  SelectHTMLAttributes,
  TdHTMLAttributes,
  TextareaHTMLAttributes,
  ThHTMLAttributes,
} from "react";

type Icon = ElementType;
type Tone =
  "neutral" | "accent" | "outline" | "success" | "warning" | "error" | "info";
type StatusTone = "success" | "warning" | "error" | "info";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "success"
  | "link"
  | "default";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the button styles on another element, e.g. a router Link. */
  as?: ElementType;
  /** Passed through to `as` (Link's `to`, anchor's `href`). */
  [key: string]: unknown;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg" | "icon" | "default";
  loading?: boolean;
}
export const Button: ForwardRefExoticComponent<
  ButtonProps & RefAttributes<HTMLButtonElement>
>;

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  icon: Icon;
  label: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
}
export const IconButton: ForwardRefExoticComponent<
  IconButtonProps & RefAttributes<HTMLButtonElement>
>;

interface FieldProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  containerClassName?: string;
  /** Decoration before the value: an icon, "₹". Not interactive. */
  leading?: ReactNode;
  /** After the value; may be a control, such as a clear button. */
  trailing?: ReactNode;
}
export const Input: ForwardRefExoticComponent<
  FieldProps &
    InputHTMLAttributes<HTMLInputElement> &
    RefAttributes<HTMLInputElement>
>;
export const Select: ForwardRefExoticComponent<
  FieldProps &
    SelectHTMLAttributes<HTMLSelectElement> &
    RefAttributes<HTMLSelectElement>
>;
export const Textarea: ForwardRefExoticComponent<
  FieldProps &
    TextareaHTMLAttributes<HTMLTextAreaElement> &
    RefAttributes<HTMLTextAreaElement>
>;
export function FormField(props: {
  id?: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: (fieldProps: Record<string, unknown>) => ReactNode;
}): JSX.Element;

interface ChoiceProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: ReactNode;
  description?: ReactNode;
}
export const Checkbox: ForwardRefExoticComponent<
  ChoiceProps & { indeterminate?: boolean } & RefAttributes<HTMLInputElement>
>;
export function Radio(props: ChoiceProps): JSX.Element;
export function RadioGroup(props: {
  legend?: ReactNode;
  name?: string;
  options: Array<{
    value: string;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
  }>;
  value?: string;
  onChange?: (value: string) => void;
  orientation?: "vertical" | "horizontal";
  className?: string;
}): JSX.Element;
export function Switch(
  props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: ReactNode;
    description?: ReactNode;
  }
): JSX.Element;

export const Card: ForwardRefExoticComponent<
  HTMLAttributes<HTMLElement> & {
    variant?: "default" | "glass";
    interactive?: boolean;
    padding?: "none" | "sm" | "md";
    as?: ElementType;
    [key: string]: unknown;
  } & RefAttributes<HTMLElement>
>;
type Slot = { children?: ReactNode; className?: string };
export function CardHeader(props: Slot): JSX.Element;
export function CardTitle(props: Slot & { as?: ElementType }): JSX.Element;
export function CardDescription(props: Slot): JSX.Element;
export function CardContent(props: Slot): JSX.Element;
export function CardFooter(props: Slot): JSX.Element;

export function Badge(
  props: Slot & { tone?: Tone; variant?: string; size?: "sm" | "md" | "lg" }
): JSX.Element;
export function Alert(
  props: Slot &
    HTMLAttributes<HTMLDivElement> & {
      tone?: StatusTone;
      title?: ReactNode;
      action?: ReactNode;
    }
): JSX.Element;
export function Avatar(props: {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}): JSX.Element;
export function Stat(props: {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  tone?: "success" | "error" | "warning" | "neutral";
  hint?: ReactNode;
  icon?: Icon;
  className?: string;
}): JSX.Element;
export function Spinner(props: {
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  className?: string;
}): JSX.Element;
export function Skeleton(props: { className?: string }): JSX.Element;
export function Tooltip(props: {
  content: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  children: JSX.Element;
}): JSX.Element;
export function Tabs(props: {
  tabs: Array<{
    id: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
  }>;
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}): JSX.Element;
export function Modal(props: {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  children?: ReactNode;
}): JSX.Element;

export function Table(
  props: Slot & { caption?: ReactNode; containerClassName?: string }
): JSX.Element;
export function TableHead(props: Slot): JSX.Element;
export function TableBody(props: Slot): JSX.Element;
export function TableRow(
  props: HTMLAttributes<HTMLTableRowElement> & { interactive?: boolean }
): JSX.Element;
export function TableHeader(
  props: ThHTMLAttributes<HTMLTableCellElement> & {
    numeric?: boolean;
    onSort?: () => void;
    sortDirection?: "asc" | "desc";
  }
): JSX.Element;
export function TableCell(
  props: TdHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }
): JSX.Element;
export function TableEmpty(props: {
  colSpan: number;
  children?: ReactNode;
}): JSX.Element;

export function EmptyState(props: {
  icon?: Icon;
  title: ReactNode;
  description?: ReactNode;
  /** A click handler (shown as a Button labelled `actionLabel`) or an element. */
  action?: (() => void) | ReactNode;
  actionLabel?: ReactNode;
  className?: string;
}): JSX.Element;
type ToneName = "neutral" | "accent" | "success" | "warning" | "error" | "info";

export function ErrorState(props: {
  title?: ReactNode;
  message?: ReactNode;
  onRetry?: () => void;
  retryLabel?: ReactNode;
  className?: string;
}): JSX.Element;
export function StatCard(props: {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  tone?: "success" | "error" | "warning" | "neutral";
  hint?: ReactNode;
  icon?: Icon;
  iconTone?: ToneName;
  variant?: "default" | "glass";
  className?: string;
  /** Passed to the Card: onClick, interactive, as, data-*. */
  [key: string]: unknown;
}): JSX.Element;
export function Progress(props: {
  value: number;
  max?: number;
  label?: ReactNode;
  valueLabel?: string;
  tone?: Exclude<ToneName, "neutral">;
  size?: "sm" | "md";
  showValue?: boolean;
  className?: string;
  /** Names the bar when no visible `label` is given. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}): JSX.Element;
export interface SegmentOption<V extends string = string> {
  value: V;
  label: ReactNode;
  icon?: Icon;
  disabled?: boolean;
}
export function SegmentedControl<V extends string = string>(props: {
  label: string;
  options: SegmentOption<V>[];
  value?: V;
  onChange?: (value: V) => void;
  className?: string;
}): JSX.Element;
export function Pagination(props: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblings?: number;
  summary?: ReactNode;
  className?: string;
}): JSX.Element | null;
export function FileDropzone(props: {
  id?: string;
  label?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Same syntax as <input accept>: ".pdf,.csv", "image/*". */
  accept?: string;
  /** Opens the camera on phones. */
  capture?: "environment" | "user";
  multiple?: boolean;
  disabled?: boolean;
  icon?: Icon;
  onFiles?: (files: File[]) => void;
  className?: string;
  children?: ReactNode;
  /** Names the control when there is no visible `label`. */
  "aria-label"?: string;
}): JSX.Element;
export interface DatePreset {
  id: string;
  label: ReactNode;
  from: string;
  to: string;
}
export function DateRange(props: {
  label?: ReactNode;
  from?: string;
  to?: string;
  onChange?: (range: { from: string; to: string }) => void;
  presets?: DatePreset[];
  min?: string;
  max?: string;
  fromLabel?: ReactNode;
  toLabel?: ReactNode;
  className?: string;
}): JSX.Element;
export function Disclosure(props: {
  title: ReactNode;
  description?: ReactNode;
  /** Before the chevron: a status Badge, a count. */
  meta?: ReactNode;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  variant?: "card" | "plain";
  className?: string;
  children?: ReactNode;
}): JSX.Element;
export function Popover(props: {
  trigger: JSX.Element;
  children?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  toggleOnClick?: boolean;
  align?: "start" | "end";
  popupRole?: "dialog" | "menu" | "listbox";
  label?: string;
  className?: string;
  panelClassName?: string;
}): JSX.Element;
export interface MenuItem {
  label: string;
  onSelect?: () => void;
  icon?: Icon;
  tone?: "danger";
  disabled?: boolean;
}
export function Menu(props: {
  items: MenuItem[];
  label?: string;
  trigger?: JSX.Element;
  align?: "start" | "end";
  className?: string;
}): JSX.Element;
export function ChartTooltip(props: {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: string | number;
    color?: string;
    dataKey?: string | number;
    payload?: { fill?: string };
  }>;
  label?: string | number;
  formatter?: (value: any, name: any) => ReactNode;
  labelFormatter?: (label: any) => ReactNode;
}): JSX.Element | null;
export function ChartLegendLabel(props: { children?: ReactNode }): JSX.Element;
export function useChartTheme(): {
  colors: string[];
  grid: string;
  axis: string;
  cursor: string;
};

export function LoadingSpinner(props: {
  size?: "sm" | "default" | "lg" | "xl";
  className?: string;
  color?: string;
}): JSX.Element;
export function LoadingOverlay(props: { message?: string }): JSX.Element;
export function LoadingCard(props: { className?: string }): JSX.Element;
export function LoadingTable(props: {
  rows?: number;
  cols?: number;
}): JSX.Element;
export function LoadingPage(): JSX.Element;
export function PageHeader(props: {
  title: ReactNode;
  subtitle?: ReactNode;
  showShadow?: boolean;
  className?: string;
  children?: ReactNode;
}): JSX.Element;
export const ErrorBoundary: ComponentType<{ children?: ReactNode }>;

export function AuthShell(props: {
  appName: ReactNode;
  tagline: ReactNode;
  highlights?: Array<{ label: string; detail: ReactNode }>;
  icon?: Icon;
  assurance?: ReactNode;
  children?: ReactNode;
}): JSX.Element;
export function CredentialsForm(props: {
  copy: Record<string, any>;
  busy?: boolean;
  error?: string;
  onSubmit: (
    values: { email: string; password: string; displayName: string },
    context: { signupMode: boolean }
  ) => unknown;
  onGoogle?: (() => void) | null;
  requireConfirm?: boolean;
}): JSX.Element;
export function AlreadySignedIn(props: {
  user: { displayName?: string | null; email?: string | null } | null;
  onContinue: () => void;
  onSignOut: () => Promise<unknown> | unknown;
  continueLabel?: string;
}): JSX.Element;
export function ThemeChoice(props: {
  title: string;
  description: ReactNode;
  lightLabel: ReactNode;
  darkLabel: ReactNode;
}): JSX.Element;
export function AppSwitcher(props: {
  className?: string;
  showLabel?: boolean;
}): JSX.Element;
export function SupportChatbot(props: {
  appName: string;
  currentUser?: { displayName?: string | null; email?: string | null } | null;
  className?: string;
}): JSX.Element;
export interface NavItem {
  name: string;
  href: string;
  icon?: Icon;
  onClick?: () => void;
}
interface ShellUser {
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
}
export function Sidebar(props: {
  appName: string;
  navigation: NavItem[];
  children?: ReactNode;
  className?: string;
}): JSX.Element;
export function UserMenu(props: {
  currentUser: ShellUser | null;
  onLogout: () => void;
  onThemeToggle: () => void;
  isDark: boolean;
  className?: string;
}): JSX.Element;
export function AppLayout(props: {
  appName: string;
  appKey?: string;
  navigation: NavItem[];
  children?: ReactNode;
  className?: string;
  showAppSwitcher?: boolean;
  customTopBar?: ReactNode;
  customBottomBar?: ReactNode;
  currentUser?: ShellUser | null;
  onLogout?: (() => void) | null;
}): JSX.Element;
export function BottomBar(props: {
  navigation: NavItem[];
  className?: string;
}): JSX.Element;
export function MobileTopBar(props: {
  appName: string;
  navigation?: NavItem[];
  currentUser?: ShellUser | null;
  onLogout?: (() => void) | null;
  onThemeToggle?: (() => void) | null;
  isDark?: boolean;
  showAppSwitcher?: boolean;
}): JSX.Element;

export function NotificationProvider(props: {
  children?: ReactNode;
}): JSX.Element;
export function useNotifications(): {
  notify: (message: ReactNode, variant?: StatusTone) => void;
  confirmAction: (options?: Record<string, unknown>) => Promise<boolean>;
  promptAction: (options?: Record<string, unknown>) => Promise<string | null>;
};

export function ThemeProvider(props: {
  children?: ReactNode;
  defaultTheme?: "light" | "dark";
  /** Glass (translucent, frosted) or solid surfaces. Persisted per app. */
  defaultMaterial?: "glass" | "solid";
  storageKey?: string;
}): JSX.Element;
export function useTheme(): {
  theme: "light" | "dark";
  isDark: boolean;
  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;
  material: "glass" | "solid";
  setMaterial: (material: "glass" | "solid") => void;
};

// Constants and tokens: re-exported from source so callers get the exact
// inferred shapes (spreading AUTH_COPY keeps every key).
export {
  chart,
  color,
  elevation,
  fontFamily,
  glass,
  motion,
  radius,
  typography,
  zIndex,
} from "./theme/tokens.js";
export { semanticSpacing, spacingScale } from "./theme/spacing.js";
export { AUTH_COPY } from "./constants/authCopy.js";
export { APPEARANCE_COPY } from "./constants/appearanceCopy.js";
export { COMPONENT_COPY, SUPPORT_COPY } from "./constants/componentCopy.js";
export function cn(...inputs: unknown[]): string;
