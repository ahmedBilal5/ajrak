import { createAjrakTheme } from "@ajrak/theme";

/**
 * Your app's theme. With no options it's Ajrak's look. To use your brand's colors,
 * set them for both modes; every Ajrak component follows:
 *
 *   createAjrakTheme({
 *     colorSchemes: {
 *       light: { palette: { primary: { main: "#2563EB" } } },
 *       dark: { palette: { primary: { main: "#60A5FA" } } },
 *     },
 *   })
 *
 * See https://ahmedbilal5.github.io/ajrak/docs/foundations/theming/
 */
export const theme = createAjrakTheme();
