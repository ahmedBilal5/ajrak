import { AjrakBarChart, AjrakChartCard, AjrakStatCard } from "@ajrak/charts";
import { AjrakButton, AjrakMeter } from "@ajrak/components";
import { spacing } from "@ajrak/design-tokens";
import { AjrakDashboardGrid, AjrakDashboardItem, AjrakDashboardPage } from "@ajrak/patterns";
import Box from "@mui/material/Box";
import { useProjects } from "../data";
import { href, routePath } from "../routes";

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;

/** A dashboard: key numbers and charts. */
export function HomePage() {
  const { projects } = useProjects();
  const open = projects.filter((p) => p.status !== "done");
  const budget = open.reduce((sum, p) => sum + p.budget, 0);
  const spent = open.reduce((sum, p) => sum + p.spent, 0);

  return (
    <AjrakDashboardPage
      title="Home"
      description="How your projects are doing."
      actions={
        <AjrakButton variant="contained" href={href(routePath({ name: "project-new" }))}>
          New project
        </AjrakButton>
      }
    >
      <AjrakDashboardGrid>
        <AjrakDashboardItem size="third">
          <AjrakStatCard
            label="Open projects"
            value={open.length}
            caption={`${projects.length - open.length} done`}
            href={href(routePath({ name: "projects" }))}
          />
        </AjrakDashboardItem>
        <AjrakDashboardItem size="third">
          <AjrakStatCard label="Budget of open projects" value={budget} valueFormat={usd} />
        </AjrakDashboardItem>
        <AjrakDashboardItem size="third">
          <AjrakStatCard
            label="Spent so far"
            value={spent}
            valueFormat={usd}
            caption="On open projects"
          />
        </AjrakDashboardItem>

        <AjrakDashboardItem size="twoThirds">
          <AjrakChartCard
            headingLevel="h2"
            title="Budget and spend"
            description="Open projects, USD"
          >
            <AjrakBarChart
              layout="horizontal"
              height={300}
              valueFormat={usd}
              yAxis={[{ data: open.map((p) => p.name) }]}
              series={[
                { label: "Budget", data: open.map((p) => p.budget) },
                { label: "Spent", data: open.map((p) => p.spent) },
              ]}
            />
          </AjrakChartCard>
        </AjrakDashboardItem>
        <AjrakDashboardItem size="third">
          <AjrakChartCard headingLevel="h2" title="Budget used" tableToggle={false}>
            <Box sx={{ display: "grid", gap: `${spacing.xlsm}px`, pt: `${spacing.xs}px` }}>
              {open.slice(0, 4).map((p) => (
                <AjrakMeter
                  key={p.id}
                  label={p.name}
                  value={p.spent}
                  max={p.budget}
                  format="percent"
                />
              ))}
            </Box>
          </AjrakChartCard>
        </AjrakDashboardItem>
      </AjrakDashboardGrid>
    </AjrakDashboardPage>
  );
}
