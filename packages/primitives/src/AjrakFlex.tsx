import { Box, type BoxProps } from "@mui/material";
import React from "react";
import {
  type ResponsiveValue,
  resolveResponsiveGap,
  resolveResponsiveProp,
  type Space,
} from "./system";

export interface AjrakFlexProps extends Omit<BoxProps, "gap"> {
  /** Gap between children. Accepts a token key or a responsive object. */
  gap?: ResponsiveValue<Space>;
  /** Main-axis direction. @default 'row' */
  direction?: ResponsiveValue<React.CSSProperties["flexDirection"]>;
  /** Cross-axis alignment (alignItems). */
  align?: ResponsiveValue<React.CSSProperties["alignItems"]>;
  /** Main-axis distribution (justifyContent). */
  justify?: ResponsiveValue<React.CSSProperties["justifyContent"]>;
  /** Allow children to wrap. Pass `true` for `'wrap'`. @default false */
  wrap?: boolean | ResponsiveValue<React.CSSProperties["flexWrap"]>;
}

/**
 * Generic flex container. Use `AjrakStack` for vertical, `AjrakInline` for horizontal wrapping row.
 *
 * @example
 * <AjrakFlex direction="row" gap="md" align="center">
 *   <Avatar />
 *   <AjrakText>Name</AjrakText>
 * </AjrakFlex>
 *
 * @example Responsive
 * <AjrakFlex direction={{ xs: 'column', md: 'row' }} gap={{ xs: 'sm', md: 'lg' }}>
 *   <Panel />
 *   <Panel />
 * </AjrakFlex>
 */
export const AjrakFlex = React.forwardRef<HTMLDivElement, AjrakFlexProps>(function AjrakFlex(
  { gap, direction, align, justify, wrap, sx, ...rest },
  ref,
) {
  const resolvedWrap =
    wrap === true ? "wrap" : wrap === false ? undefined : resolveResponsiveProp(wrap);
  return (
    <Box
      ref={ref}
      sx={[
        {
          display: "flex",
          flexDirection: resolveResponsiveProp(direction),
          alignItems: resolveResponsiveProp(align),
          justifyContent: resolveResponsiveProp(justify),
          flexWrap: resolvedWrap,
          gap: resolveResponsiveGap(gap),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    />
  );
});
