import {
  AjrakAreaChart,
  AjrakBarChart,
  AjrakChartCard,
  AjrakPieChart,
  AjrakStatCard,
} from "@ajrak/charts";
import { AjrakButton, AjrakEmptyState, AjrakSelect, AjrakStatus } from "@ajrak/components";
import type { AjrakDateRange } from "@ajrak/date-picker";
import { spacing } from "@ajrak/design-tokens";
import { AjrakDashboardGrid, AjrakDashboardItem, AjrakDashboardPage } from "@ajrak/patterns";
import Box from "@mui/material/Box";
import { useEffect, useMemo, useState } from "react";
import { addDays, type Customer, customerMrr, OWNERS } from "../data/customers";
import { dashboardMetrics, pastDue } from "../data/query";
import { useData } from "../data/store";
import { useRouter } from "../router";
import { href, routePath } from "../routes";

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const money = new Intl.NumberFormat("en-US", usd);

const FORMATS = {
  day: { month: "short", day: "numeric" },
  week: { month: "short", day: "numeric" },
  month: { month: "short", year: "2-digit" },
} as const;

export function DashboardPage() {
  const { customers, ready, today } = useData();
  const { navigate } = useRouter();
  const [range, setRange] = useState<AjrakDateRange>(() => ({
    start: addDays(today, -89),
    end: today,
  }));
  const [owner, setOwner] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [updated, setUpdated] = useState(() => new Date());

  useEffect(() => {
    if (!refreshing) return;
    const t = setTimeout(() => {
      setRefreshing(false);
      setUpdated(new Date());
    }, 700);
    return () => clearTimeout(t);
  }, [refreshing]);

  const scoped = useMemo(
    () => (owner === "all" ? customers : customers.filter((c) => c.owner === owner)),
    [customers, owner],
  );
  const metrics = useMemo(
    () =>
      range.start && range.end ? dashboardMetrics(scoped, range.start, range.end, today) : null,
    [scoped, range.start, range.end, today],
  );
  const loading = !ready;
  const busy = loading || refreshing;
  const series = metrics?.series ?? [];
  const per = metrics?.granularity ?? "day";
  const format = (d: Date) => d.toLocaleDateString("en-US", FORMATS[per]);
  const overdue = pastDue(scoped).slice(0, 5);

  return (
    <AjrakDashboardPage
      title="Dashboard"
      description="Revenue and customers across your workspace."
      actions={
        <AjrakButton variant="contained" href={href(routePath({ name: "customer-new" }))}>
          New customer
        </AjrakButton>
      }
      dateRange={range}
      onDateRangeChange={setRange}
      today={today}
      filters={
        <AjrakSelect
          label="Account owner"
          value={owner}
          onChange={(e) => setOwner(String(e.target.value))}
          options={[
            { value: "all", label: "Everyone" },
            ...OWNERS.map((o) => ({ value: o, label: o })),
          ]}
          sx={{ minWidth: 180 }}
        />
      }
      lastUpdated={updated}
      onRefresh={() => setRefreshing(true)}
      refreshing={refreshing}
    >
      <AjrakDashboardGrid>
        <AjrakDashboardItem size="quarter">
          <AjrakStatCard
            label="Monthly recurring revenue"
            value={metrics?.mrr.value ?? null}
            previousValue={metrics?.mrr.previous}
            comparisonLabel="vs start of period"
            valueFormat={usd}
            trend={series.map((p) => p.mrr)}
            loading={loading}
            href={href(routePath({ name: "customers" }))}
          />
        </AjrakDashboardItem>
        <AjrakDashboardItem size="quarter">
          <AjrakStatCard
            label="Paying customers"
            value={metrics?.paying.value ?? null}
            previousValue={metrics?.paying.previous}
            comparisonLabel="vs start of period"
            loading={loading}
          />
        </AjrakDashboardItem>
        <AjrakDashboardItem size="quarter">
          <AjrakStatCard
            label="Sign-ups"
            value={metrics?.signups.value ?? null}
            previousValue={metrics?.signups.previous}
            comparisonLabel="vs previous period"
            trend={series.map((p) => p.signups)}
            trendType="bar"
            loading={loading}
          />
        </AjrakDashboardItem>
        <AjrakDashboardItem size="quarter">
          <AjrakStatCard
            label="Cancellations"
            value={metrics?.churned.value ?? null}
            previousValue={metrics?.churned.previous}
            goodDirection="down"
            comparisonLabel="vs previous period"
            loading={loading}
          />
        </AjrakDashboardItem>

        <AjrakDashboardItem size="twoThirds">
          <AjrakChartCard
            headingLevel="h2"
            title="Monthly recurring revenue"
            description={`At the end of each ${per}, USD`}
          >
            <AjrakAreaChart
              loading={busy}
              height={280}
              valueFormat={usd}
              xAxis={[{ data: series.map((p) => p.start), valueFormatter: format }]}
              series={[{ label: "Revenue", data: series.map((p) => p.mrr) }]}
            />
          </AjrakChartCard>
        </AjrakDashboardItem>
        <AjrakDashboardItem size="third">
          <AjrakChartCard headingLevel="h2" title="Paying customers by plan">
            <AjrakPieChart
              loading={busy}
              data={metrics?.byPlan ?? []}
              centerLabel="Customers"
              height={240}
            />
          </AjrakChartCard>
        </AjrakDashboardItem>

        <AjrakDashboardItem size="half">
          <AjrakChartCard headingLevel="h2" title="Sign-ups" description={`Per ${per}`}>
            <AjrakBarChart
              loading={busy}
              height={240}
              xAxis={[{ data: series.map((p) => p.start), valueFormatter: format }]}
              series={[{ label: "Sign-ups", data: series.map((p) => p.signups) }]}
            />
          </AjrakChartCard>
        </AjrakDashboardItem>
        <AjrakDashboardItem size="half">
          <AjrakChartCard
            headingLevel="h2"
            title="Revenue by industry"
            description="At the end of the period, USD"
          >
            <AjrakBarChart
              loading={busy}
              layout="horizontal"
              height={240}
              valueFormat={usd}
              yAxis={[{ data: (metrics?.byIndustry ?? []).map((i) => i.label) }]}
              series={[{ label: "Revenue", data: (metrics?.byIndustry ?? []).map((i) => i.value) }]}
            />
          </AjrakChartCard>
        </AjrakDashboardItem>

        <AjrakDashboardItem size="full">
          <AjrakChartCard
            headingLevel="h2"
            title="Overdue accounts"
            description="Customers whose latest invoice is unpaid, largest first"
            tableToggle={false}
            action={
              <AjrakButton
                size="small"
                onClick={() => navigate(`${routePath({ name: "customers" })}?status=past_due`)}
              >
                View all
              </AjrakButton>
            }
          >
            {overdue.length === 0 ? (
              <AjrakEmptyState
                size="sm"
                title="Nothing overdue"
                description="Every account is paid up."
              />
            ) : (
              <OverdueList customers={overdue} />
            )}
          </AjrakChartCard>
        </AjrakDashboardItem>
      </AjrakDashboardGrid>
    </AjrakDashboardPage>
  );
}

function OverdueList({ customers }: { customers: Customer[] }) {
  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
      {customers.map((c) => (
        <Box
          component="li"
          key={c.id}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: `${spacing.md}px`,
            py: `${spacing.sm}px`,
            borderTop: "1px solid var(--mui-palette-divider)",
            "&:first-of-type": { borderTop: 0 },
          }}
        >
          <Box
            component="a"
            href={href(routePath({ name: "customer", id: c.id }))}
            sx={{ flex: 1, minWidth: 0, color: "var(--mui-palette-text-primary)", fontWeight: 500 }}
          >
            {c.name}
          </Box>
          <AjrakStatus status="error" label="Past due" size="sm" />
          <Box sx={{ width: 96, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
            {money.format(customerMrr(c))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
