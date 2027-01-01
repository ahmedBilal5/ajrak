import { AjrakAreaChart, AjrakChartCard, AjrakLineChart } from "@ajrak/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { churnRate, months, mrrByPlan, newCustomers, usd, weeklyActive, weeks } from "./sampleData";

const meta = {
  title: "Charts/Line and area charts",
  component: AjrakLineChart,
  tags: ["test"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof AjrakLineChart>;
export default meta;
type Story = StoryObj;

const plans = Object.entries(mrrByPlan).map(([label, data]) => ({ label, data }));
const weekLabel = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** Dates on the x axis get a time scale. Hover shows the value at each point. */
export const Default: Story = {
  render: () => (
    <AjrakChartCard title="Weekly active users" description="Last 12 weeks">
      <AjrakLineChart
        xAxis={[{ data: weeks, valueFormatter: weekLabel }]}
        series={[{ label: "Active users", data: weeklyActive }]}
      />
    </AjrakChartCard>
  ),
};

/** Several lines take the chart palette in order, with a legend. */
export const MultipleSeries: Story = {
  render: () => (
    <AjrakChartCard title="MRR by plan" description="USD">
      <AjrakLineChart valueFormat={usd} xAxis={[{ data: months }]} series={plans} />
    </AjrakChartCard>
  ),
};

/** `AjrakAreaChart` fills under the line with a light wash. */
export const Area: Story = {
  render: () => (
    <AjrakChartCard title="New customers" description="Per month">
      <AjrakAreaChart xAxis={[{ data: months }]} series={[{ label: "New customers", data: newCustomers }]} />
    </AjrakChartCard>
  ),
};

/** `stacked` shows parts adding up to the total. */
export const StackedArea: Story = {
  render: () => (
    <AjrakChartCard title="MRR by plan" description="Stacked, USD">
      <AjrakAreaChart stacked valueFormat={usd} xAxis={[{ data: months }]} series={plans} />
    </AjrakChartCard>
  ),
};

/** `valueFormat` sets tooltips, the table and the axis, here as percentages. */
export const Percentages: Story = {
  render: () => (
    <AjrakChartCard title="Monthly churn" description="Share of customers who cancelled">
      <AjrakLineChart
        showMarks
        valueFormat={{ style: "percent", maximumFractionDigits: 1 }}
        xAxis={[{ data: months }]}
        series={[{ label: "Churn", data: churnRate }]}
      />
    </AjrakChartCard>
  ),
};

/** Value-axis ticks go compact ("20K") once the axis reaches 10,000. */
export const CompactTicks: Story = {
  render: () => (
    <AjrakLineChart
      title="MRR, Growth plan"
      valueFormat={usd}
      xAxis={[{ data: months }]}
      series={[{ label: "Growth", data: mrrByPlan.Growth }]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("$40K")).toBeInTheDocument();
    const table = canvas.getByRole("table");
    await expect(within(table).getByRole("cell", { name: "$36,900" })).toBeInTheDocument();
  },
};
