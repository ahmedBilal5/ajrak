/**
 * AjrakCircularProgress — the design-system loading spinner.
 *
 * Extends MUI `CircularProgress`: every variant, color, thickness and slot
 * passes through, fully typed. The one change is that `size` defaults to `24`
 * (MUI's default is `40`), which suits buttons, rows and dense layouts.
 *
 * @example
 * ```tsx
 * <AjrakCenter sx={{ height: 200 }}>
 *   <AjrakCircularProgress size={40} />
 * </AjrakCenter>
 * ```
 */

import CircularProgress, { type CircularProgressProps } from "@mui/material/CircularProgress";
import { forwardRef, memo } from "react";

export interface AjrakCircularProgressProps extends CircularProgressProps {}

const AjrakCircularProgressImpl = forwardRef<HTMLSpanElement, AjrakCircularProgressProps>(
  function AjrakCircularProgress({ size = 24, ...rest }, ref) {
    return <CircularProgress ref={ref} size={size} {...rest} />;
  },
);

AjrakCircularProgressImpl.displayName = "AjrakCircularProgress";

export const AjrakCircularProgress = memo(AjrakCircularProgressImpl);
