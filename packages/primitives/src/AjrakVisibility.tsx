import { Box, type BoxProps } from "@mui/material";
import React from "react";
import type { Breakpoint } from "./system";
import { buildDisplaySx } from "./visibility";

export interface AjrakShowProps extends Omit<BoxProps, "display"> {
  /** Show children from this breakpoint up. */
  above?: Breakpoint;
  /** Show children below this breakpoint (not at it), like MUI's `down`. */
  below?: Breakpoint;
}

/**
 * Conditionally renders children via CSS `display` at breakpoints. No JS — no layout shift.
 *
 * @example
 * <AjrakShow above="md"><DesktopSidebar /></AjrakShow>
 * <AjrakShow below="md"><MobileDrawer /></AjrakShow>
 */
export const AjrakShow = React.forwardRef<HTMLDivElement, AjrakShowProps>(function AjrakShow(
  { above, below, sx, ...rest },
  ref,
) {
  const displaySx = buildDisplaySx(above, below, "block");
  return <Box ref={ref} sx={[displaySx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...rest} />;
});

export interface AjrakHideProps extends Omit<BoxProps, "display"> {
  /** Hide children from this breakpoint up. */
  above?: Breakpoint;
  /** Hide children below this breakpoint (not at it), like MUI's `down`. */
  below?: Breakpoint;
}

/**
 * Hides children via CSS `display: none` at breakpoints. No JS — no layout shift.
 *
 * @example
 * <AjrakHide below="md"><WideContent /></AjrakHide>
 * <AjrakHide above="lg"><CompactContent /></AjrakHide>
 */
export const AjrakHide = React.forwardRef<HTMLDivElement, AjrakHideProps>(function AjrakHide(
  { above, below, sx, ...rest },
  ref,
) {
  const displaySx = buildDisplaySx(above, below, "none");
  return <Box ref={ref} sx={[displaySx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...rest} />;
});
