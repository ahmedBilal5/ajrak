// MUI type augmentations (palette, breakpoints, chip). A real import so tsc emits them to dist.
import "./mui-overrides";

export { baseThemeOptions, createAjrakTheme, theme } from "./create-theme";
export { AjrakThemeModeSwitcher } from "./mode-switcher";

export type { AjrakDesignSystemProviderProps } from "./provider";
export { AjrakDesignSystemProvider, useSafeThemeMode, useThemeMode } from "./provider";
export { type RadiusKey, radius, radiusTimes } from "./radius";
export { textVariantStyle } from "./text-style";
export { useBreakpoint } from "./use-breakpoint";
