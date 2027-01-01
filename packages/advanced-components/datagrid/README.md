# @ajrak/datagrid

The free, MIT-licensed MUI X Data Grid with Ajrak styling. Import MUI X types and helpers, such as `GridColDef`, from `@mui/x-data-grid`.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/datagrid @mui/x-data-grid @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakDatagrid } from "@ajrak/datagrid";
import type { GridColDef } from "@mui/x-data-grid";

const columns: GridColDef[] = [{ field: "name", headerName: "Name", flex: 1 }];

<AjrakDatagrid rows={rows} columns={columns} />;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/advanced-components/datagrid/](https://ahmedbilal5.github.io/ajrak/docs/advanced-components/datagrid/)

## License

MIT
