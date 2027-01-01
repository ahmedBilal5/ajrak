# @ajrak/versioning

A version history drawer: published versions and autosaves on a timeline, with preview, rename, restore, duplicate and delete. Works with any backend.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/versioning @mui/material @mui/lab @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakVersionHistoryDrawer } from "@ajrak/versioning";

<AjrakVersionHistoryDrawer
  open={open}
  onClose={() => setOpen(false)}
  versions={versions} // newest first: { id, status: "published" | "draft", label?, updatedAt }
  onRestore={(version) => api.restoreVersion(version.id)}
/>;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/kits/version-history/](https://ahmedbilal5.github.io/ajrak/docs/kits/version-history/)

## License

MIT
