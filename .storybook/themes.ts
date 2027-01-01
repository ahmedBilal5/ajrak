import { theme as ajrakTheme, createAjrakTheme } from "@ajrak/theme";
import type { Theme } from "@mui/material/styles";
import {
  BRAND_PALETTES,
  type BrandName,
  DEFAULT_BRAND,
  isBrand,
  schemePalette,
} from "./brand-palettes";

export { DEFAULT_BRAND };

function brandOf(name: BrandName): Theme {
  const p = BRAND_PALETTES[name];
  return createAjrakTheme({
    colorSchemes: {
      light: { palette: schemePalette(p.light, "light") },
      dark: { palette: schemePalette(p.dark, "dark") },
    },
  });
}

/**
 * Sample brands for the Storybook toolbar. Each one but Ajrak's default is built with `createAjrakTheme`,
 * the same API apps use, so switching brands also tests that every component
 * follows the theme instead of Ajrak's built-in colors.
 */
export const BRAND_THEMES: Record<BrandName, { title: string; theme: Theme }> = {
  ajrak: { title: BRAND_PALETTES.ajrak.title, theme: ajrakTheme },
  slate: { title: BRAND_PALETTES.slate.title, theme: brandOf("slate") },
  clay: { title: BRAND_PALETTES.clay.title, theme: brandOf("clay") },
  forest: { title: BRAND_PALETTES.forest.title, theme: brandOf("forest") },
};

export function brandTheme(brand: unknown): Theme {
  return isBrand(brand) ? BRAND_THEMES[brand].theme : ajrakTheme;
}
