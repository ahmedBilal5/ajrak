# @ajrak/global-search

A grouped, command-palette style search box and a matching "View all results" page for Ajrak apps. Works with any backend: you pass async functions, Ajrak handles debouncing, request cancellation, grouping, highlighting and paging.

```bash
pnpm add @ajrak/global-search @ajrak/components @ajrak/datagrid @mui/material @mui/x-data-grid @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

## Search box

```tsx
import { AjrakGlobalSearch } from "@ajrak/global-search";

<AjrakGlobalSearch
  onSearch={async (query, { signal }) => {
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal });
    return res.json(); // { groups: [{ type, results, totalCount }], totalCount }
  }}
  config={{
    customer: {
      displayLabel: "Customers",
      labelKey: "name",
      descriptionKey: "city",
      onClickResult: (row) => navigate(`/customers/${row.id}`),
    },
  }}
  onClickViewAll={(query) => navigate(`/search?q=${query}`)}
/>;
```

## Results page

```tsx
import { AjrakViewAllSearchResults } from "@ajrak/global-search";

<AjrakViewAllSearchResults
  query={query}
  config={{ customer: { tabLabel: "Customers", columns } }}
  onFetchPage={async ({ type, query, page, pageSize, sortModel, signal }) => {
    const res = await fetch(`/api/search/${type}?q=${query}&page=${page}&size=${pageSize}`, {
      signal,
    });
    return res.json(); // { rows, totalCount }
  }}
/>;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/kits/global-search/](https://ahmedbilal5.github.io/ajrak/docs/kits/global-search/)
