/**
 * AjrakBadge — the design-system badge / notification indicator.
 *
 * Thin wrapper over MUI `Badge` with theme styling. `badgeContent` accepts
 * any `ReactNode`. Pass the element the badge sits on as `children`, and style
 * the badge itself with `slotProps.badge.sx`.
 *
 * All standard MUI Badge props pass through: `variant` (`standard | dot`),
 * `color`, `anchorOrigin`, `max`, `showZero`, `invisible`, `overlap`,
 * `slotProps`, `slots`, `sx`.
 *
 *
 * @example
 * ```tsx
 * <AjrakBadge badgeContent={notifications.length} color="error">
 *   <NotificationsIcon />
 * </AjrakBadge>
 * ```
 */

import { Badge, type BadgeProps } from "@mui/material";
import { forwardRef, memo } from "react";

export type AjrakBadgeProps = BadgeProps;

const AjrakBadgeImpl = forwardRef<HTMLSpanElement, AjrakBadgeProps>(
  function AjrakBadge(props, ref) {
    return <Badge ref={ref} {...props} />;
  },
);

AjrakBadgeImpl.displayName = "AjrakBadge";

export const AjrakBadge = memo(AjrakBadgeImpl);
