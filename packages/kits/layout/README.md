# @ajrak/layout

A complete application frame: `AjrakAppShell` with a collapsible sidebar, top bar, banner, footer and notification drawer.

Part of [Ajrak](https://ajrak.js.org/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/layout @ajrak/icons @mui/icons-material @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ajrak.js.org/docs/foundations/installation/).

```tsx
import Home from "@ajrak/icons/Home";
import { AjrakAppShell } from "@ajrak/layout";

<AjrakAppShell
  sidebarProps={{
    items: [{ key: "home", label: "Home", icon: <Home />, path: "/" }],
    selectedKey: "home",
  }}
  topBarProps={{ appTitle: "Acme" }}
>
  <HomePage />
</AjrakAppShell>;
```

Documentation: [https://ajrak.js.org/docs/kits/layout/](https://ajrak.js.org/docs/kits/layout/)

## License

MIT
