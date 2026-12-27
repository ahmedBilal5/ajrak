/**
 * Fabric color tokens. Components read these through the MUI theme's CSS
 * variables, so prefer `var(--mui-palette-*)` in styles and use these values
 * only where a raw color is unavoidable (e.g. canvas drawing, charts).
 *
 * The default is Ocean: a blue primary (`brand.primary`) and teal secondary on cool
 * blue-gray neutrals, with white cards on a pale blue-gray page. Status colors keep their conventional hues
 * (green success, amber warning, red error, blue info and running). Every token has a dark-scheme counterpart in `dark`.
 */
// --- Brand ---
export const brand = {
  primary: "#1D5FBF",
  primaryLight: "#4A82D4",
  secondary: "#0F766E",
  navy: "#174C99",
  yellow: "#FFC000",
  info: "#00AEEF",
  grayDark: "#58595B",
  grayLight: "#D1D3D4",
} as const;

// --- Text ---
export const text = {
  primary: "#1B2430",
  secondary: "#556275",
  medium: "#2B3645",
  muted: "#5A6779",
  disabled: "#97A3B3",
  inverse: "#ffffff",
  heading: "#1B2430",
} as const;

// --- Surface / Background ---
export const surface = {
  primary: "#FFFFFF",
  secondary: "#F3F6FA",
  tertiary: "#E9EEF5",
  brandLight: "#E4ECF7",
  info: "#e6f7fe",
  warning: "#fff6d9",
  overlay: "rgba(0, 0, 0, 0.08)",
  // Semantic backgrounds
  queued: "#E9EEF5",
  running: "#EBF9FF",
  success: "#F2FAF0",
  warningBg: "#FEF6EC",
  cancelled: "#FCF1ED",
  error: "#FFEBEB",
  suspended: "#DDE4ED",
  archived: "#E7E9EE",
  unknown: "#E7ECEE",
} as const;

export const scrollbar = {
  thumb: "#97A3B3",
} as const;

// --- Border ---
export const border = {
  default: "#D9E1EB",
  light: "#E6ECF3",
  strong: "#97A3B3",
  focus: "#1D5FBF",
} as const;

// --- Status ---
// Light-mode status colors meet WCAG AA (4.5:1) with white text on top, so they work
// as fills, borders and icons alike. Use `statusText` for text on the pale tints.
export const status = {
  success: "#2E7D32",
  warning: "#B45309",
  error: "#C60000",
  info: "#1F6FB2",
  published: "#0277BD",
  queued: "#556275",
  running: "#0277BD",
  cancelled: "#C2410C",
  suspended: "#757575",
  archived: "#616161",
  unknown: "#455A64",
} as const;

export const statusText = {
  running: "#01579B",
  success: "#276A2B",
  warning: "#92400E",
  cancelled: "#B0431C",
  error: "#A30000",
} as const;

// --- Chip ---
export const chip = {
  text: {
    queued: "#455A64",
    running: "#01579B",
    success: "#276A2B",
    warning: "#92400E",
    cancelled: "#B0431C",
    error: "#A30000",
    suspended: "#616161",
    archived: "#575757",
    unknown: "#455A64",
  },
  default: { bg: "#E9EEF5", text: "#4F5B6B", border: "#D9E1EB", solid: "#5A6779" },
  disabled: { bg: "#EEF2F7", text: "#C3CEDB", border: "#DDE4ED" },
} as const;

// --- Tag ---
export const tag = {
  textHover: "#2B3645",
  dualSub: "#4F5B6B",
} as const;

// --- Field ---
export const field = {
  label: "#556275",
  labelHover: "#344052",
  underline: "#BCC7D4",
} as const;

// --- Picker ---
export const picker = {
  sunday: "#A30000",
  selected: "#DCE7F7",
  weekday: "#2B3645",
  nav: "#556275",
} as const;

// --- Tab ---
export const tab = {
  hover: "#174C99",
  disabled: "#C6D0DC",
  text: "#556275",
  textHover: "#2B3645",
  hoverBg: "#EEF3FA",
  pressText: "#0F1720",
} as const;

export const stepper = {
  checkedBg: "#F1F9F1",
  disabledBg: "#DDE4ED",
  label: "#0F1720",
} as const;

// --- Menu ---
export const menu = {
  textHover: "#1B2430",
  bgHover: "#EEF3FA",
  bgPress: "#DCE7F7",
} as const;

export const accordion = {
  hoverBg: "#F5F8FC",
} as const;

export const appShell = {
  text: "#556275",
  hover: "#1951A2",
  toggleBg: "#E9EEF5",
  toggleBgHover: "#F3F6FA",
  toggleBgPress: "#E6ECF3",
  badgeBg: "#C3CEDB",
} as const;

// --- Action (interactive elements) ---
export const action = {
  primary: "#1D5FBF",
  primaryHover: "#174C99",
  primaryActive: "#123D7A",
  secondary: "#1D5FBF",
  secondaryHover: "#174C99",
  disabled: "#97A3B3",
  selected: "#E9EEF5",
} as const;

// --- Labels (categorical) ---
export const labels = {
  gray: "#8c8c8c",
  blue: "#2563eb",
  red: "#dc2626",
  yellow: "#ca8a04",
  green: "#16a34a",
  purple: "#9333ea",
  cyan: "#0891b2",
  brown: "#92400e",
  pink: "#db2777",
} as const;

// --- Charts ---
/**
 * Series colors for charts, in a fixed order: the first series takes slot 1, the
 * second slot 2, and so on. The order keeps neighbors apart for color-blind readers
 * (checked with protanopia and deuteranopia simulation in light and dark mode), so
 * don't reorder it, and don't add a ninth: fold extra series into "Other".
 * Aqua, yellow and pink sit below 3:1 on white, so charts that use them always show
 * a legend and offer a table view.
 */
export const chart = {
  categorical: [
    "#2a78d6", // blue
    "#eb6834", // orange
    "#1baf7a", // aqua
    "#eda100", // yellow
    "#e87ba4", // pink
    "#008300", // green
    "#6250d6", // violet
    "#e34948", // red
  ],
} as const;

/**Random colors that fall outside of all color groups */
export const others = {
  blue: "#0a6fc4",
  black: "#000000",
  gray: "#97A3B3",
  lightGray: "#C3CEDB",
} as const;
// --- Dark mode overrides ---
export const dark = {
  brand: {
    primary: "#8AB4F8",
    primaryLight: "#A9C8FA",
    secondary: "#5EEAD4",
    navy: "#B3CEFB",
    yellow: "#ffd54d",
    info: "#67d4f1",
    grayDark: "#a3a5a8",
    grayLight: "#6b6e70",
  },
  text: {
    primary: "#E5ECF4",
    secondary: "#A3B0C0",
    medium: "#CBD5E1",
    muted: "#8E9BAD",
    disabled: "#667385",
    inverse: "#0B1B33",
    heading: "#E5ECF4",
  },
  surface: {
    primary: "#17202A",
    secondary: "#0D131A",
    tertiary: "#1F2A36",
    brandLight: "#273245",
    info: "#1A2630",
    warning: "#2a2010",
    overlay: "rgba(0, 0, 0, 0.4)",
    queued: "rgba(158, 158, 158, 0.16)",
    running: "rgba(103, 212, 241, 0.16)",
    success: "rgba(74, 222, 128, 0.16)",
    warningBg: "rgba(251, 191, 36, 0.16)",
    cancelled: "rgba(240, 145, 94, 0.16)",
    error: "rgba(248, 113, 113, 0.16)",
    suspended: "rgba(158, 158, 158, 0.16)",
    archived: "rgba(160, 160, 160, 0.16)",
    unknown: "rgba(160, 160, 160, 0.16)",
  },
  border: { default: "#2D3A49", light: "#243140", strong: "#3A4A5C", focus: "#8AB4F8" },
  /** Text on the dark status tints. Error is lighter than `status.error` to reach 4.5:1 on its tint. */
  statusText: {
    running: "#67d4f1",
    success: "#4ade80",
    warning: "#fbbf24",
    cancelled: "#f0915e",
    error: "#fa8a8a",
  },
  status: {
    success: "#4ade80",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#67B6F1",
    infoLight: "rgba(103, 182, 241, 0.24)",
    published: "#67d4f1",
    queued: "#b0b0b0",
    running: "#67d4f1",
    cancelled: "#f0915e",
    suspended: "#bdbdbd",
    archived: "#ABABAB",
    unknown: "#8F8F8F",
  },
  // Status text in dark mode reuses dark.status.*
  chip: {
    default: {
      bg: "rgba(160, 160, 160, 0.16)",
      text: "#A3B0C0",
      border: "#2D3A49",
      solid: "#A3B0C0",
    },
    disabled: { bg: "rgba(160, 160, 160, 0.08)", text: "#667385", border: "#243140" },
  },
  tag: {
    textHover: "#E5ECF4",
    dualSub: "#CBD5E1",
  },
  field: {
    label: "#A3B0C0",
    labelHover: "#DAE2EC",
    underline: "#475464",
  },
  picker: {
    sunday: "#e57373",
    selected: "rgba(138, 180, 248, 0.16)",
    weekday: "#A3B0C0",
    nav: "#A3B0C0",
  },
  tab: {
    hover: "#A9C8FA",
    disabled: "#667385",
    text: "#A3B0C0",
    textHover: "#E5ECF4",
    hoverBg: "rgba(255, 255, 255, 0.08)",
    pressText: "#F1F5FA",
  },
  // Opaque so the connector line never shows through a step icon.
  stepper: {
    checkedBg: "#1c434a",
    disabledBg: "#243140",
    label: "#E5ECF4",
  },
  menu: {
    textHover: "#FFFFFF",
    bgHover: "rgba(255, 255, 255, 0.08)",
    bgPress: "rgba(255, 255, 255, 0.12)",
  },
  accordion: {
    hoverBg: "rgba(255, 255, 255, 0.04)",
  },
  appShell: {
    text: "#A3B0C0",
    hover: "#A7C7FA",
    toggleBg: "rgba(160, 160, 160, 0.12)",
    toggleBgHover: "rgba(160, 160, 160, 0.16)",
    toggleBgPress: "rgba(160, 160, 160, 0.24)",
    badgeBg: "#2D3A49",
  },
  // The same eight hues, stepped for dark surfaces.
  chart: {
    categorical: [
      "#3987e5",
      "#d95926",
      "#199e70",
      "#c98500",
      "#d55181",
      "#008300",
      "#9085e9",
      "#e66767",
    ],
  },
  action: {
    primary: "#8AB4F8",
    primaryHover: "rgba(138, 180, 248, 0.08)",
    primaryActive: "#A9C8FA",
    secondary: "#8AB4F8",
    secondaryHover: "#A9C8FA",
    disabled: "#667385",
    selected: "rgba(138, 180, 248, 0.12)",
  },
} as const;

export type BrandColors = typeof brand;
export type TextColors = typeof text;
export type SurfaceColors = typeof surface;
export type ScrollbarColors = typeof scrollbar;
export type BorderColors = typeof border;
export type StatusColors = typeof status;
export type StatusTextColors = typeof statusText;
export type ChipColors = typeof chip;
export type TagColors = typeof tag;
export type FieldColors = typeof field;
export type PickerColors = typeof picker;
export type TabColors = typeof tab;
export type StepperColors = typeof stepper;
export type MenuColors = typeof menu;
export type AccordionColors = typeof accordion;
export type AppShellColors = typeof appShell;
export type ActionColors = typeof action;
export type LabelColors = typeof labels;
export type ChartColors = typeof chart;
export type DarkColors = typeof dark;
