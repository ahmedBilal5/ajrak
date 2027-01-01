import { AjrakBarChart, AjrakChartCard } from "@ajrak/charts";
import Box from "@mui/material/Box";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { months, newCustomers, quarters, ticketsByChannel, topAccounts, usd } from "./sampleData";

const meta = {
  title: "Charts/Bar chart",
  component: AjrakBarChart,
  tags: ["test"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof AjrakBarChart>;
export default meta;
type Story = StoryObj;

const channels = Object.entries(ticketsByChannel).map(([label, data]) => ({ label, data }));

/** One series takes the brand color and needs no legend: the title names it. */
export const Default: Story = {
  render: () => (
    <AjrakChartCard title="New customers" description="Per month, 2026">
      <AjrakBarChart
        xAxis={[{ data: months }]}
        series={[{ label: "New customers", data: newCustomers }]}
      />
    </AjrakChartCard>
  ),
};

/** Several series take the chart palette in order, with a legend. */
export const Grouped: Story = {
  render: () => (
    <AjrakChartCard title="Support tickets by channel" description="Per quarter">
      <AjrakBarChart xAxis={[{ data: quarters }]} series={channels} />
    </AjrakChartCard>
  ),
};

/** Give series the same `stack` to show parts adding up to a total. */
export const Stacked: Story = {
  render: () => (
    <AjrakChartCard title="Support tickets" description="Per quarter, by channel">
      <AjrakBarChart
        xAxis={[{ data: quarters }]}
        series={channels.map((s) => ({ ...s, stack: "total" }))}
      />
    </AjrakChartCard>
  ),
};

/** `layout="horizontal"` for long category names, such as account names. */
export const Horizontal: Story = {
  render: () => (
    <AjrakChartCard title="Top accounts" description="Annual contract value">
      <AjrakBarChart
        layout="horizontal"
        height={260}
        valueFormat={usd}
        yAxis={[{ data: topAccounts.map((a) => a.name), width: 130 }]}
        series={[{ label: "Contract value", data: topAccounts.map((a) => a.acv) }]}
      />
    </AjrakChartCard>
  ),
};

/** No card: pass `title` so screen readers know what the chart shows. */
export const WithoutCard: Story = {
  render: () => (
    <Box sx={{ maxWidth: 560 }}>
      <AjrakBarChart
        title="New customers per month"
        height={220}
        xAxis={[{ data: months.slice(0, 6) }]}
        series={[{ label: "New customers", data: newCustomers.slice(0, 6) }]}
      />
    </Box>
  ),
};

/** Loading with nothing to show yet, and no data. */
export const LoadingAndEmpty: Story = {
  render: () => (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { md: "1fr 1fr" } }}>
      <AjrakChartCard title="Revenue" tableToggle={false}>
        <AjrakBarChart loading height={200} xAxis={[{ data: [] }]} series={[{ label: "Revenue", data: [] }]} />
      </AjrakChartCard>
      <AjrakChartCard title="Refunds" tableToggle={false}>
        <AjrakBarChart height={200} xAxis={[{ data: [] }]} series={[{ label: "Refunds", data: [] }]} />
      </AjrakChartCard>
    </Box>
  ),
};

/** The data is also a table for screen readers, named after the chart. */
export const ScreenReaderTable: Story = {
  render: () => (
    <AjrakBarChart
      title="Support tickets by channel"
      xAxis={[{ data: quarters }]}
      series={channels}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("figure", { name: "Support tickets by channel" })).toBeInTheDocument();
    const table = canvas.getByRole("table");
    const heads = within(table).getAllByRole("columnheader").map((h) => h.textContent);
    await expect(heads).toEqual(["Category", "Email", "Chat", "Phone"]);
    await expect(within(table).getByRole("rowheader", { name: "Q4" })).toBeInTheDocument();
  },
};
