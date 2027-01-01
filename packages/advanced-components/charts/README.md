# @ajrak/charts

Bar, line, area, pie and sparkline charts, a chart card with a Chart/Table switch, and stat cards, built on the free MIT tier of MUI X Charts. Colors come from the theme, so brand themes and dark mode apply, and every chart has a table view for screen readers.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/charts @mui/x-charts @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakBarChart, AjrakChartCard, AjrakStatCard } from "@ajrak/charts";

<AjrakStatCard
  label="Active customers"
  value={1284}
  previousValue={1190}
  comparisonLabel="vs last month"
/>;

<AjrakChartCard title="New customers by month">
  <AjrakBarChart
    xAxis={[{ data: ["Jan", "Feb", "Mar"] }]}
    series={[{ label: "Customers", data: [42, 57, 61] }]}
  />
</AjrakChartCard>;
```

Series colors come from `theme.palette.chart.categorical`. Change them with `createAjrakTheme` from `@ajrak/theme`.

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/charts/overview/](https://ahmedbilal5.github.io/ajrak/docs/charts/overview/)

## License

MIT
