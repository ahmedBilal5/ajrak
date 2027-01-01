import { Box, type BoxProps } from "@mui/material";
import React from "react";

/**
 * Fills remaining flex space (`flex: 1; min-width: 0`). Use inside `AjrakFlex`/`AjrakInline` to push siblings apart.
 *
 * @example
 * <AjrakFlex>
 *   <Logo />
 *   <AjrakGrow>{children}</AjrakGrow>
 *   <UserMenu />
 * </AjrakFlex>
 */
export interface AjrakGrowProps extends BoxProps {}

export const AjrakGrow = React.forwardRef<HTMLDivElement, AjrakGrowProps>(function AjrakGrow(
  { sx, ...rest },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={[{ flex: 1, minWidth: 0 }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
      {...rest}
    />
  );
});
