import { Box, type BoxProps } from "@mui/material";
import React from "react";
import {
  type ResponsiveValue,
  resolveResponsiveGap,
  resolveResponsiveProp,
  type Space,
} from "./system";

export interface AjrakStackProps extends Omit<BoxProps, "gap"> {
  /** Vertical gap between children. Accepts a token key or a responsive object. */
  gap?: ResponsiveValue<Space>;
  /** Horizontal alignment of children (alignItems). */
  align?: ResponsiveValue<React.CSSProperties["alignItems"]>;
  /** Vertical distribution (justifyContent). */
  justify?: ResponsiveValue<React.CSSProperties["justifyContent"]>;
}

/**
 * Vertical flex column. Shorthand for `<AjrakFlex direction="column">`.
 *
 * @example
 * <AjrakStack gap="md">
 *   <AjrakText>First</AjrakText>
 *   <AjrakText>Second</AjrakText>
 * </AjrakStack>
 *
 * @example Responsive
 * <AjrakStack gap={{ xs: 'sm', md: 'xl' }}>
 *   <Card />
 *   <Card />
 * </AjrakStack>
 */
export const AjrakStack = React.forwardRef<HTMLElement, AjrakStackProps>(function AjrakStack(
  { gap, align, justify, sx, ...rest },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={[
        {
          display: "flex",
          flexDirection: "column",
          alignItems: resolveResponsiveProp(align),
          justifyContent: resolveResponsiveProp(justify),
          gap: resolveResponsiveGap(gap),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    />
  );
});
