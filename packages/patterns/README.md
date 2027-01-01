# @ajrak/patterns

Whole pages for Ajrak apps, assembled from Ajrak components and kits:

- `AjrakListPage`: header, filter bar, data grid, bulk actions, export, and empty, no-results and error states.
- `AjrakDetailPage`: header with status and actions, key-value summary, tabbed sections and an activity side panel.
- `AjrakFilterBar` and `useFilterParams`: search and filters, kept in the URL.
- `AjrakFormPage`: create and edit pages with view and edit modes, a sticky Save bar and an unsaved-changes warning.
- `AjrakSettingsPage`, `AjrakSettingsGroup` and `AjrakSettingsRow`: a section list with grouped setting rows.
- `AjrakDashboardPage`, `AjrakDashboardGrid` and `AjrakDashboardItem`: a header, one date-range filter row and a responsive widget grid for stat cards and charts from `@ajrak/charts`.
- `AjrakSystemPage`: 404, 403, no-access, server-error and maintenance pages.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/patterns @mui/material @mui/x-data-grid @mui/x-date-pickers react-hook-form @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakSystemPage } from "@ajrak/patterns";

<AjrakSystemPage kind="not-found" homeHref="/" />;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/patterns/list-page/](https://ahmedbilal5.github.io/ajrak/docs/patterns/list-page/)

## License

MIT
