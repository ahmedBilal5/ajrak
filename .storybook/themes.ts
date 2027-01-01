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
 * Sample brands for the Storybook toolbar. Each one but Darya, Ajrak's default, is built with `createAjrakTheme`,
 * the same API apps use, so switching brands also tests that every component
 * follows the theme instead of Ajrak's built-in colors.
 */
export const BRAND_THEMES: Record<BrandName, { title: string; theme: Theme }> = {
  darya: { title: BRAND_PALETTES.darya.title, theme: ajrakTheme },
  loha: { title: BRAND_PALETTES.loha.title, theme: brandOf("loha") },
  anar: { title: BRAND_PALETTES.anar.title, theme: brandOf("anar") },
  neem: { title: BRAND_PALETTES.neem.title, theme: brandOf("neem") },
};

export function brandTheme(brand: unknown): Theme {
  return isBrand(brand) ? BRAND_THEMES[brand].theme : ajrakTheme;
}
