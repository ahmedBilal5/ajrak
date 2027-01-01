import { radius } from "@ajrak/theme";
/**
 * AjrakChartCard — a card that frames one chart: a title, an optional description and
 * action, and a Chart/Table switch so anyone can read the exact values.
 *
 * Any Ajrak chart inside follows the switch and takes the card's title as its name, so
 * you don't repeat it. Use it as a dashboard widget.
 *
 * @example
 * ```tsx
 * <AjrakChartCard title="Revenue by month" description="Last 12 months, USD">
 *   <AjrakBarChart xAxis={[{ data: months }]} series={[{ label: "Revenue", data: revenue }]} />
 * </AjrakChartCard>
 * ```
 */

import { AjrakToggleButtonGroup } from "@ajrak/components";
import { fontSize, fontWeight, spacing } from "@ajrak/design-tokens";
import ShowChartIcon from "@ajrak/icons/ShowChart";
import TableRowsIcon from "@ajrak/icons/TableRows";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { forwardRef, type ReactNode, useId, useMemo, useState } from "react";
import { type AjrakChartView, ChartCardContext } from "../internal/shared";

export interface AjrakChartCardProps {
  /** What the chart shows, e.g. "Revenue by month". Also names the chart for screen readers. */
  title: string;
  /** A line under the title: the unit, period or source. */
  description?: ReactNode;
  /** Content at the top right, e.g. a menu button or a "View report" link. */
  action?: ReactNode;
  /** Show the Chart/Table switch. @default true */
  tableToggle?: boolean;
  /** The view, to control it. */
  view?: AjrakChartView;
  /** The starting view when uncontrolled. @default "chart" */
  defaultView?: AjrakChartView;
  /** Called when the user switches between chart and table. */
  onViewChange?: (view: AjrakChartView) => void;
  /** Content under the chart, e.g. a note or a link. */
  footer?: ReactNode;
  /** Heading level of the title. @default "h3" */
  headingLevel?: "h2" | "h3" | "h4";
  /** The chart. */
  children: ReactNode;
  /** System styles on the root. */
  sx?: SxProps<Theme>;
}

/** A card that frames a chart, with a title and a Chart/Table switch. */
export const AjrakChartCard = forwardRef<HTMLElement, AjrakChartCardProps>(function AjrakChartCard(
  {
    title,
    description,
    action,
    tableToggle = true,
    view,
    defaultView = "chart",
    onViewChange,
    footer,
    headingLevel = "h3",
    children,
    sx,
  },
  ref,
) {
  const headingId = useId();
  const [ownView, setOwnView] = useState<AjrakChartView>(defaultView);
  const current = view ?? ownView;
  const context = useMemo(() => ({ view: current, title }), [current, title]);

  return (
    <Box
      ref={ref}
      component="section"
      aria-labelledby={headingId}
      sx={[
        {
          display: "flex",
          flexDirection: "column",
          gap: `${spacing.md}px`,
          minWidth: 0,
          p: `${spacing.lg}px`,
          borderRadius: radius.lg,
          border: "1px solid var(--mui-palette-divider)",
          backgroundColor: "var(--mui-palette-background-paper)",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: `${spacing.sm}px` }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box
            component={headingLevel}
            id={headingId}
            sx={{
              m: 0,
              fontSize: fontSize.lg,
              lineHeight: 1.4,
              fontWeight: fontWeight.semiBold,
              color: "var(--mui-palette-text-primary)",
            }}
          >
            {title}
          </Box>
          {description && (
            <Box
              sx={{
                mt: "2px",
                fontSize: fontSize.md,
                color: "var(--mui-palette-text-secondary)",
              }}
            >
              {description}
            </Box>
          )}
        </Box>
        {tableToggle && (
          <AjrakToggleButtonGroup
            size="small"
            aria-label={`${title}: view as`}
            value={current}
            onChange={(_, next: AjrakChartView | null) => {
              if (!next) return;
              setOwnView(next);
              onViewChange?.(next);
            }}
            items={[
              { value: "chart", icon: <ShowChartIcon />, "aria-label": "Chart" },
              { value: "table", icon: <TableRowsIcon />, "aria-label": "Table" },
            ]}
            sx={{ flexShrink: 0 }}
          />
        )}
        {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
      </Box>
      <ChartCardContext.Provider value={context}>
        <Box sx={{ minWidth: 0 }}>{children}</Box>
      </ChartCardContext.Provider>
      {footer && (
        <Box sx={{ fontSize: fontSize.md, color: "var(--mui-palette-text-secondary)" }}>
          {footer}
        </Box>
      )}
    </Box>
  );
});
