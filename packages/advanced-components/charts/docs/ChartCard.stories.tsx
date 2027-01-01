import { AjrakButton } from "@ajrak/components";
import { AjrakBarChart, AjrakChartCard, AjrakLineChart } from "@ajrak/charts";
import Box from "@mui/material/Box";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { months, mrrTotal, newCustomers, usd } from "./sampleData";

const meta = {
  title: "Charts/Chart card",
  component: AjrakChartCard,
  tags: ["test"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof AjrakChartCard>;
export default meta;
type Story = StoryObj;

/** A title, a description and the Chart/Table switch. */
export const Default: Story = {
  render: () => (
    <AjrakChartCard title="Monthly recurring revenue" description="USD, 2026">
      <AjrakLineChart
        valueFormat={usd}
        xAxis={[{ data: months }]}
        series={[{ label: "MRR", data: mrrTotal }]}
        area
      />
    </AjrakChartCard>
  ),
};

/** An action at the top right, and a footer. */
export const WithActionAndFooter: Story = {
  render: () => (
    <AjrakChartCard
      title="New customers"
      description="Per month"
      action={
        <AjrakButton size="small" variant="text">
          View report
        </AjrakButton>
      }
      footer="Trials that converted are counted in the month they converted."
    >
      <AjrakBarChart xAxis={[{ data: months }]} series={[{ label: "New customers", data: newCustomers }]} />
    </AjrakChartCard>
  ),
};

/** The switch shows the same numbers as a table, for exact values and screen readers. */
export const TableView: Story = {
  render: () => (
    <AjrakChartCard title="New customers" description="First half">
      <AjrakBarChart
        xAxis={[{ data: months.slice(0, 6) }]}
        series={[{ label: "New customers", data: newCustomers.slice(0, 6) }]}
      />
    </AjrakChartCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Chart" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    const region = canvas.getByRole("region", { name: "New customers table" });
    await expect(region).toBeVisible();
    await expect(within(region).getByRole("rowheader", { name: "Mar" })).toBeVisible();
    await expect(within(region).getByRole("cell", { name: "57" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
  },
};

/** While new data loads, the last chart stays on screen, dimmed, instead of flashing. */
export const Refreshing: Story = {
  render: function Render() {
    const [loading, setLoading] = useState(false);
    const [offset, setOffset] = useState(0);
    useEffect(() => {
      if (!loading) return;
      const t = setTimeout(() => {
        setOffset((o) => o + 1);
        setLoading(false);
      }, 1200);
      return () => clearTimeout(t);
    }, [loading]);
    return (
      <Box sx={{ display: "grid", gap: 1, justifyItems: "start" }}>
        <AjrakButton size="small" variant="outlined" onClick={() => setLoading(true)} disabled={loading}>
          Reload
        </AjrakButton>
        <Box sx={{ width: "100%" }}>
          <AjrakChartCard title="New customers">
            <AjrakBarChart
              loading={loading}
              xAxis={[{ data: months.slice(0, 6) }]}
              series={[
                {
                  label: "New customers",
                  data: newCustomers.slice(offset % 6, (offset % 6) + 6),
                },
              ]}
            />
          </AjrakChartCard>
        </Box>
      </Box>
    );
  },
};
