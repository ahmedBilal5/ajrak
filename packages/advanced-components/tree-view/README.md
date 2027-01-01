# @ajrak/tree-view

The free MUI X Tree View with Ajrak styling.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/tree-view @mui/x-tree-view @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakTreeView } from "@ajrak/tree-view";

<AjrakTreeView
  aria-label="Files"
  nodes={[{ id: "docs", label: "Documents", children: [{ id: "q3", label: "Q3 report.pdf" }] }]}
  defaultExpandedItems={["docs"]}
/>;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/advanced-components/tree-view/](https://ahmedbilal5.github.io/ajrak/docs/advanced-components/tree-view/)

## License

MIT
