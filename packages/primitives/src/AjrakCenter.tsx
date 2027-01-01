import { Box, type BoxProps } from "@mui/material";
import React from "react";

export interface AjrakCenterProps extends BoxProps {}

/**
 * Centers children both horizontally and vertically.
 *
 * @example
 * <AjrakCenter sx={{ height: 200 }}>
 *   <Spinner />
 * </AjrakCenter>
 */
export const AjrakCenter = React.forwardRef<HTMLDivElement, AjrakCenterProps>(function AjrakCenter(
  { sx, ...rest },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={[
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    />
  );
});
