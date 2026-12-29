import {
  FabricButton,
  FabricCircularProgress,
  FabricDrawer,
  FabricIconButton,
  FabricMenu,
  type FabricMenuItem,
} from "@fabric-kit/components";
import { fontWeight, spacing, zIndex } from "@fabric-kit/design-tokens";
import CloseIcon from "@fabric-kit/icons/Close";
import MoreHorizIcon from "@fabric-kit/icons/MoreHoriz";
import NotificationsOutlinedIcon from "@fabric-kit/icons/NotificationsOutlined";
import SettingsOutlinedIcon from "@fabric-kit/icons/SettingsOutlined";
import SwapVertIcon from "@fabric-kit/icons/SwapVert";
import { FabricFlex, FabricStack, FabricText } from "@fabric-kit/primitives";
import { radius, useBreakpoint } from "@fabric-kit/theme";
import { Tooltip } from "@mui/material";
import React from "react";
import type { FabricNotificationDrawerProps } from "../types";
import { TOPBAR_HEIGHT } from "../types";
import { NotificationListItem } from "./NotificationListItem";

const DEFAULT_WIDTH = 420;

/**
 * Right-anchored notification drawer with infinite scroll, sort/filter header,
 * and per-item action buttons.
 *
 * On mobile (`< md`) the drawer expands to full screen width.
 * Integrates with `FabricTopBar.onNotificationClick` to open.
 *
 * @example
 * ```tsx
 * <FabricNotificationDrawer
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   items={notifications}
 *   hasMore={hasNextPage}
 *   onLoadMore={fetchNextPage}
 *   onAction={(id, action) => mutate({ id, action })}
 *   onMarkAllRead={markAllRead}
 * />
 * ```
 */
export function FabricNotificationDrawer({
  open,
  onClose,
  items,
  loading = false,
  hasMore = false,
  onLoadMore,
  onMarkAllRead,
  onItemClick,
  onAction,
  actionLoadingIds,
  onViewAll,
  onSettings,
  onSenderClick,
  onSortByUnread,
  onSortByDate,
  width,
  disablePortal = false,
  sx,
}: FabricNotificationDrawerProps) {
  const isMobile = useBreakpoint("down", "md");
  const unread = items.filter((item) => !item.isRead).length;
  const drawerWidth = isMobile ? "100%" : (width ?? DEFAULT_WIDTH);

  const sortMenuItems: FabricMenuItem[] = [
    ...(onSortByUnread
      ? [{ label: "Sort by unread", onClick: () => onSortByUnread() } as FabricMenuItem]
      : []),
    ...(onSortByDate
      ? [{ label: "Sort by date", onClick: () => onSortByDate() } as FabricMenuItem]
      : []),
  ];

  const optionsMenuItems: FabricMenuItem[] = [
    ...(onMarkAllRead
      ? [{ label: "Mark all as read", onClick: () => onMarkAllRead() } as FabricMenuItem]
      : []),
  ];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!hasMore || !onLoadMore) return;
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 100) {
      onLoadMore();
    }
  };

  return (
    <FabricDrawer
      anchor="right"
      open={open}
      onClose={onClose}
      disablePortal={disablePortal}
      slotProps={{
        paper: {
          sx: {
            width: drawerWidth,
            // 100% of the modal root: the viewport, or the frame with disablePortal.
            maxWidth: "100%",
            zIndex: zIndex.drawer,
          },
        },
      }}
    >
      <FabricStack sx={{ height: "100%", overflow: "hidden", ...sx }}>
        {/* Header */}
        <FabricFlex
          align="center"
          justify="space-between"
          sx={{
            px: `${spacing.lg}px`,
            minHeight: TOPBAR_HEIGHT,
            borderBottom: "1px solid var(--mui-palette-divider)",
            flexShrink: 0,
          }}
        >
          <FabricFlex align="center" gap="sm" sx={{ minWidth: 0 }}>
            <FabricText component="h2" textVariant="headingSm" sx={{ m: 0 }}>
              Notifications
            </FabricText>
            {unread > 0 && (
              <FabricText
                component="span"
                textVariant="uiSm"
                aria-label={`${unread} unread`}
                sx={{
                  px: "6px",
                  minWidth: 20,
                  lineHeight: "20px",
                  textAlign: "center",
                  borderRadius: radius.full,
                  fontWeight: fontWeight.semiBold,
                  bgcolor: "var(--mui-palette-primary-main)",
                  color: "var(--mui-palette-primary-contrastText)",
                }}
              >
                {unread}
              </FabricText>
            )}
          </FabricFlex>

          <FabricFlex align="center" gap="xs">
            {sortMenuItems.length > 0 && (
              <HeaderIconMenu
                icon={<SwapVertIcon />}
                label="Sort"
                items={sortMenuItems}
                testId="sort-menu"
              />
            )}
            {optionsMenuItems.length > 0 && (
              <HeaderIconMenu
                icon={<MoreHorizIcon />}
                label="More options"
                items={optionsMenuItems}
                testId="options-menu"
              />
            )}
            {onSettings && (
              <HeaderButton
                label="Notification settings"
                onClick={onSettings}
                testId="notification-settings"
              >
                <SettingsOutlinedIcon />
              </HeaderButton>
            )}
            <HeaderButton label="Close notifications" onClick={onClose} testId="notification-close">
              <CloseIcon />
            </HeaderButton>
          </FabricFlex>
        </FabricFlex>

        {/* Content */}
        {loading && items.length === 0 ? (
          <FabricFlex align="center" justify="center" sx={{ flex: 1 }}>
            <FabricCircularProgress />
          </FabricFlex>
        ) : items.length === 0 ? (
          <FabricFlex align="center" justify="center" sx={{ flex: 1 }}>
            <FabricStack
              gap="sm"
              sx={{ alignItems: "center", color: "var(--mui-palette-text-secondary)" }}
            >
              <NotificationsOutlinedIcon
                sx={{ fontSize: 32, color: "var(--mui-palette-text-disabled)" }}
              />
              <FabricText textVariant="bodyMd" sx={{ color: "inherit" }}>
                No notifications
              </FabricText>
            </FabricStack>
          </FabricFlex>
        ) : (
          <FabricStack
            component="ul"
            aria-label="Notifications"
            onScroll={handleScroll}
            sx={{ flex: 1, overflowY: "auto", m: 0, p: 0, listStyle: "none" }}
          >
            {items.map((item) => (
              <NotificationListItem
                key={item.id}
                item={item}
                onItemClick={onItemClick}
                onAction={onAction}
                onSenderClick={onSenderClick}
                isActionLoading={actionLoadingIds?.includes(item.id)}
              />
            ))}

            {/* Scroll loading indicator */}
            {hasMore && (
              <FabricFlex component="li" align="center" justify="center" sx={{ py: 2 }}>
                <FabricCircularProgress size={20} />
              </FabricFlex>
            )}

            {/* End of list — view all */}
            {!hasMore && items.length > 0 && onViewAll && (
              <FabricFlex component="li" align="center" justify="center" sx={{ py: 1.5 }}>
                <FabricButton variant="text" size="small" onClick={onViewAll}>
                  View all notifications
                </FabricButton>
              </FabricFlex>
            )}
          </FabricStack>
        )}
      </FabricStack>
    </FabricDrawer>
  );
}

/* ------------------------------------------------------------------ */
/*  Header icon with dropdown menu                                     */
/* ------------------------------------------------------------------ */

/** A 32px icon button in the drawer header, with a tooltip that names it. */
function HeaderButton({
  label,
  onClick,
  testId,
  children,
  ...aria
}: {
  label: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  testId?: string;
  children: React.ReactNode;
  "aria-haspopup"?: "menu";
  "aria-expanded"?: boolean;
}) {
  return (
    <Tooltip title={label}>
      <FabricIconButton
        aria-label={label}
        onClick={onClick}
        data-testid={testId}
        {...aria}
        sx={{
          width: 32,
          height: 32,
          borderRadius: radius.md,
          color: "var(--mui-palette-text-secondary)",
          "& .MuiSvgIcon-root": { fontSize: 20 },
          "&:hover": {
            bgcolor: "var(--mui-palette-action-hover)",
            color: "var(--mui-palette-text-primary)",
          },
        }}
      >
        {children}
      </FabricIconButton>
    </Tooltip>
  );
}

/** A header button that opens a FabricMenu dropdown. */
function HeaderIconMenu({
  icon,
  label,
  items,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  items: FabricMenuItem[];
  testId?: string;
}) {
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  return (
    <>
      <HeaderButton
        label={label}
        testId={testId}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchorEl)}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        {icon}
      </HeaderButton>
      <FabricMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        items={items.map((item) => ({
          ...item,
          onClick: (e: React.MouseEvent<HTMLLIElement>) => {
            item.onClick?.(e);
            setAnchorEl(null);
          },
        }))}
      />
    </>
  );
}
