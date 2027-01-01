# @ajrak/layout

A complete application frame: `AjrakAppShell` with a collapsible sidebar, top bar, banner, footer and notification drawer.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/layout @ajrak/icons @mui/icons-material @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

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

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/kits/layout/](https://ahmedbilal5.github.io/ajrak/docs/kits/layout/)

## License

MIT
