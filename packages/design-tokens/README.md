# @ajrak/design-tokens

Ajrak's design tokens: color, typography, spacing, radii, shadows, motion and z-index as plain TypeScript values, with a dark-scheme set.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/design-tokens
```

```tsx
import { radii, spacing } from "@ajrak/design-tokens";
import Box from "@mui/material/Box";

<Box sx={{ p: `${spacing.md}px`, borderRadius: `${radii.lg}px` }}>…</Box>;
```

Use colors through the theme's CSS variables (`var(--mui-palette-text-primary)`) rather than the raw values, so dark mode applies.

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/foundations/design-tokens/](https://ahmedbilal5.github.io/ajrak/docs/foundations/design-tokens/)

## License

MIT
