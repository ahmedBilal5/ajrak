import { AjrakButton, AjrakCircularProgress } from "@ajrak/components";
import { AjrakFlex, AjrakText } from "@ajrak/primitives";
import { radius } from "@ajrak/theme";
import type { NotificationItem } from "../types";

/** Action buttons rendered per notification item based on type and state. */
export function NotificationActions({
  item,
  onAction,
  isLoading,
}: {
  item: NotificationItem;
  onAction?: (itemId: string | number, action: string) => void;
  isLoading?: boolean;
}) {
  if (item.type === "readonly") return null;

  // Already actioned — show status badge
  if (item.actionPerformed) {
    const isPositive = ["approved", "start"].includes(item.actionPerformed.toLowerCase());
    return (
      <AjrakFlex sx={{ pt: 1 }}>
        <AjrakText
          textVariant="uiMd"
          sx={{
            px: 1,
            py: 0.25,
            borderRadius: radius.md,
            bgcolor: isPositive
              ? "var(--mui-palette-success-light)"
              : "var(--mui-palette-error-light)",
            color: isPositive ? "var(--mui-palette-success-dark)" : "var(--mui-palette-error-dark)",
          }}
        >
          {item.actionPerformed.charAt(0).toUpperCase() + item.actionPerformed.slice(1)}
        </AjrakText>
      </AjrakFlex>
    );
  }

  if (isLoading) {
    return (
      <AjrakFlex align="center" sx={{ pt: 1.5 }}>
        <AjrakCircularProgress size={20} />
      </AjrakFlex>
    );
  }

  // Actionable: Accept / Deny
  if (item.type === "actionable" || item.type === "approval") {
    return (
      <AjrakFlex gap="sm" sx={{ pt: 1.5 }}>
        <AjrakButton
          size="small"
          onClick={() => onAction?.(item.id, "approved")}
          sx={{ minWidth: 0, px: 1.5, height: 30 }}
        >
          Accept
        </AjrakButton>
        <AjrakButton
          size="small"
          variant="outlined"
          onClick={() => onAction?.(item.id, "denied")}
          sx={{ minWidth: 0, px: 1.5, height: 30 }}
        >
          Deny
        </AjrakButton>
      </AjrakFlex>
    );
  }

  // Onboarding: Skip / Start
  if (item.type === "onboarding") {
    return (
      <AjrakFlex gap="sm" sx={{ pt: 1.5 }}>
        <AjrakButton
          size="small"
          variant="outlined"
          onClick={() => onAction?.(item.id, "skip")}
          sx={{ minWidth: 0, px: 1.5, height: 30 }}
        >
          Skip
        </AjrakButton>
        <AjrakButton
          size="small"
          onClick={() => onAction?.(item.id, "start")}
          sx={{ minWidth: 0, px: 1.5, height: 30 }}
        >
          Start
        </AjrakButton>
      </AjrakFlex>
    );
  }

  return null;
}
