# @ajrak/components

MUI components with Ajrak's defaults and extra props: loading buttons with menus, data-driven selects, dialogs with actions, tags, status chips and more. Every MUI prop still works.

Part of [Ajrak](https://ajrak.js.org/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/components @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ajrak.js.org/docs/foundations/installation/).

```tsx
import { AjrakButton } from "@ajrak/components";

<AjrakButton variant="contained" loading={saving}>
  Save
</AjrakButton>;
```

Documentation: [https://ajrak.js.org/docs/components/button/](https://ajrak.js.org/docs/components/button/)

## License

MIT
