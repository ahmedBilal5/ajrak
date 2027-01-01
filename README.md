<p align="center">
  <img src=".storybook/static/ajrak-logo.svg" alt="Ajrak" height="48" />
</p>

<p align="center">
  <strong>MUI, with the app already built.</strong><br />
  A free, open-source design system and set of app kits on top of <a href="https://mui.com">MUI</a>.
</p>

<p align="center">
  <a href="https://ahmedbilal5.github.io/ajrak/">Website</a> ·
  <a href="https://ahmedbilal5.github.io/ajrak/docs/">Documentation</a> ·
  <a href="https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/">Installation</a> ·
  <a href="https://ahmedbilal5.github.io/ajrak/storybook/">Storybook</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <img src=".github/assets/ajrak-site.png" alt="The Ajrak website: a live analytics dashboard built with Ajrak components" width="900" />
</p>

---

Ajrak gives your React app a consistent look and the screens most products need, without giving up anything MUI offers:

- **A theme** with light and dark modes, built from design tokens, plus `createAjrakTheme` to make it your brand.
- **Components**: MUI components with better defaults and the props you end up adding anyway (button loading and menus, data-driven selects, dialogs with actions, status tags).
- **Data controls**: the free, MIT-licensed MUI X data grid, date pickers and tree view, styled to match.
- **Kits for whole features**: an app shell, a search palette, a streaming AI assistant, version history and a workflow canvas. Kits take async functions, so they work with any backend.
- **3,300+ icons** from Material Symbols, plus every `@mui/icons-material` name.

Everything is MIT licensed. Ajrak uses only free MUI packages, so you never need an MUI X license key.

The name comes from ajrak, the block-printed cloth of Sindh, and the logo is the eight-pointed star printed on it. Ajrak was called Fabric until 0.10, with packages under `@fabric-kit`; [Moving from Fabric](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/#moving-from-fabric) lists what to rename.

## Quick start

Start a new app with the theme, the app shell and a dashboard, list, detail, form and settings page:

```bash
npm create @ajrak/app@latest my-app
```

Or add Ajrak to an existing app:

```bash
pnpm add @ajrak/theme @ajrak/components @ajrak/icons \
  @mui/material @mui/icons-material \
  @emotion/react @emotion/styled @fontsource/geist @fontsource/geist-mono
```

```tsx
import "@fontsource/geist/400.css";
import "@fontsource/geist/600.css";
import { AjrakDesignSystemProvider } from "@ajrak/theme";
import { AjrakButton } from "@ajrak/components";

export function App() {
  return (
    <AjrakDesignSystemProvider>
      <AjrakButton variant="contained">Get started</AjrakButton>
    </AjrakDesignSystemProvider>
  );
}
```

The [installation guide](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/) covers Next.js, dark mode, fonts and troubleshooting.

## Packages

| Package                                                          | What it is                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`@ajrak/design-tokens`](packages/design-tokens)                 | Color, type, spacing, radii, shadows and motion as plain values.   |
| [`@ajrak/theme`](packages/theme)                                 | The MUI theme, `AjrakDesignSystemProvider` and `createAjrakTheme`. |
| [`@ajrak/primitives`](packages/primitives)                       | Flex, Stack, Inline, Grid, Text and Surface.                       |
| [`@ajrak/icons`](packages/icons)                                 | Tree-shakeable Material Symbols icons.                             |
| [`@ajrak/hooks`](packages/hooks)                                 | React hooks and locale-aware formatting helpers.                   |
| [`@ajrak/components`](packages/components)                       | MUI components with Ajrak defaults and extra props.                |
| [`@ajrak/forms`](packages/forms)                                 | Form bindings for every input, form layout and a wizard.           |
| [`@ajrak/datagrid`](packages/advanced-components/datagrid)       | The data grid, styled, with bulk actions and saved views.          |
| [`@ajrak/date-picker`](packages/advanced-components/date-picker) | Date, time and date-range pickers.                                 |
| [`@ajrak/charts`](packages/advanced-components/charts)           | Themed charts, sparklines, chart cards and stat cards.             |
| [`@ajrak/tree-view`](packages/advanced-components/tree-view)     | The free MUI X tree view, styled.                                  |
| [`@ajrak/layout`](packages/kits/layout)                          | App shell, sidebar, top bar, banner, footer and notifications.     |
| [`@ajrak/global-search`](packages/kits/global-search)            | A grouped search palette and a results page.                       |
| [`@ajrak/chatbot`](packages/kits/chatbot)                        | A streaming assistant panel for any backend.                       |
| [`@ajrak/versioning`](packages/kits/versioning)                  | A version history drawer.                                          |
| [`@ajrak/canvas-builder`](packages/kits/canvas-builder)          | A node-based workflow canvas on React Flow.                        |
| [`@ajrak/patterns`](packages/patterns)                           | Whole pages: list, detail, form, settings, dashboard and system.   |
| [`@ajrak/create-app`](packages/create-app)                       | A starter: `npm create @ajrak/app@latest`.                         |

## Example app

[`apps/admin`](apps/admin) is a complete admin app built only from Ajrak: a dashboard, a customer list, detail and edit pages, and settings, over mock data. [Try it live](https://ahmedbilal5.github.io/ajrak/admin/).

## Development

Requires Node 22 and pnpm 9.

```bash
pnpm install
pnpm build        # build every package
pnpm storybook    # docs at http://localhost:6007
pnpm site:dev     # the landing page
pnpm admin:dev    # the example admin app
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and [CLAUDE.md](CLAUDE.md) for the architecture rules.

## License

[MIT](LICENSE). Icons are derived from Google's Material Symbols (Apache 2.0); see [`packages/icons/NOTICE`](packages/icons/NOTICE). Ajrak is not affiliated with MUI.
