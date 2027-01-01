import { fontSize, fontWeight, letterSpacing, spacing } from "@ajrak/design-tokens";
import { Box, type BoxProps } from "@mui/material";
import { forwardRef, memo, type ReactNode } from "react";

export interface AjrakCardRow {
  /** Left-hand text, for example `Revenue`. */
  label: ReactNode;
  /** Right-aligned text, for example `$1,200`. */
  value: ReactNode;
  /** Render the row as the bold summary line, e.g. a total. */
  emphasized?: boolean;
}

export interface AjrakCardRowsProps extends Omit<BoxProps<"dl">, "children" | "component"> {
  /** The label / value pairs to show, top to bottom. */
  rows: AjrakCardRow[];
  /**
   * `medium` is the metric card list (14px, semi-bold, own padding). `compact`
   * is the list-item card style (12px, regular, no padding) meant to sit inside
   * a card body next to an icon.
   * @default "medium"
   */
  size?: "medium" | "compact";
}

/**
 * AjrakCardRows — label / value rows for metric and list-item cards.
 *
 * Renders a semantic description list (`<dl>`). Regular rows are 14px
 * body-font 600 in the muted label color; an `emphasized` row (the total) is 16px
 * heading-font 600 in the primary text color. Place it directly inside a
 * `AjrakCard`, under a `AjrakCardHeader`; it supplies its own 16px side and
 * bottom padding. `size="compact"` switches to the 12px regular rows of a
 * list-item card and drops the padding.
 *
 * @example
 * ```tsx
 * <AjrakCardRows
 *   rows={[
 *     { label: "Total", value: "128", emphasized: true },
 *     { label: "Completed", value: "96" },
 *   ]}
 * />
 * ```
 */
const AjrakCardRowsImpl = forwardRef<HTMLDListElement, AjrakCardRowsProps>(function AjrakCardRows(
  { rows, size = "medium", sx, ...rest },
  ref,
) {
  const sxList = Array.isArray(sx) ? sx : sx ? [sx] : [];
  const compact = size === "compact";
  return (
    <Box
      ref={ref}
      component="dl"
      sx={[
        (theme) => ({
          display: "flex",
          flexDirection: "column",
          gap: `${spacing.sm}px`,
          margin: 0,
          padding: compact ? 0 : `0 ${spacing.lg}px ${spacing.lg}px`,
          "& .AjrakCardRows-row": {
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: `${compact ? spacing.xs : spacing.lg}px`,
            fontFamily: theme.typography.fontFamily,
            fontSize: compact ? fontSize.sm : fontSize.md,
            fontWeight: compact ? fontWeight.regular : fontWeight.semiBold,
            lineHeight: compact ? "14px" : "20px",
            letterSpacing: compact ? "normal" : letterSpacing.wide,
            color: "var(--mui-palette-control-label)",
          },
          "& .AjrakCardRows-row--emphasized": {
            fontFamily: theme.typography.h6.fontFamily,
            fontSize: fontSize.lg,
            letterSpacing: "normal",
            color: "var(--mui-palette-text-primary)",
          },
          "& dt, & dd": { margin: 0 },
          "& dd": { textAlign: "right" },
        }),
        ...sxList,
      ]}
      {...rest}
    >
      {rows.map((row, index) => (
        <Box
          key={index}
          className={`AjrakCardRows-row${row.emphasized ? " AjrakCardRows-row--emphasized" : ""}`}
        >
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </Box>
      ))}
    </Box>
  );
});

AjrakCardRowsImpl.displayName = "AjrakCardRows";

export const AjrakCardRows = memo(AjrakCardRowsImpl);
