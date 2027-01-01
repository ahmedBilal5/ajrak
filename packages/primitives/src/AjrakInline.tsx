import { Box, type BoxProps } from "@mui/material";
import React from "react";
import {
  type ResponsiveValue,
  resolveResponsiveGap,
  resolveResponsiveProp,
  type Space,
} from "./system";

export interface AjrakInlineProps extends Omit<BoxProps, "gap"> {
  /** Horizontal gap between items. Accepts a token key or a responsive object. */
  gap?: ResponsiveValue<Space>;
  /** Vertical alignment of items. @default 'center' */
  align?: ResponsiveValue<React.CSSProperties["alignItems"]>;
}

/**
 * Horizontal wrapping row with items centered by default.
 *
 * @example
 * <AjrakInline gap="sm">
 *   <Chip label="Tag A" />
 *   <Chip label="Tag B" />
 * </AjrakInline>
 */
export const AjrakInline = React.forwardRef<HTMLDivElement, AjrakInlineProps>(function AjrakInline(
  { gap, align = "center", sx, ...rest },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={[
        {
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: resolveResponsiveProp(align),
          gap: resolveResponsiveGap(gap),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    />
  );
});
