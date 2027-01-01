import { spacing } from "@ajrak/design-tokens";
import { Divider as MuiDivider, type DividerProps as MuiDividerProps } from "@mui/material";
import React from "react";
import type { Space } from "./system";

export interface AjrakDividerProps extends MuiDividerProps {
  /** Vertical margin above and below the divider. @see Space */
  spacing?: Space;
}

/**
 * Themed horizontal rule with token-based vertical spacing.
 *
 * @example
 * <AjrakDivider spacing="md" />
 */
export const AjrakDivider = React.forwardRef<HTMLHRElement, AjrakDividerProps>(
  function AjrakDivider({ spacing: spacingKey, sx, ...rest }, ref) {
    const baseSx = spacingKey ? { my: `${spacing[spacingKey]}px` } : {};
    return (
      <MuiDivider ref={ref} sx={[baseSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} {...rest} />
    );
  },
);
