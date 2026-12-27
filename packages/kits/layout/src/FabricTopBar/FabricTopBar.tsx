import { FabricBadge, FabricIconButton } from "@fabric-kit/components";
import { fontWeight, spacing } from "@fabric-kit/design-tokens";
import DarkModeOutlinedIcon from "@fabric-kit/icons/DarkModeOutlined";
import LightModeOutlinedIcon from "@fabric-kit/icons/LightModeOutlined";
import MenuIcon from "@fabric-kit/icons/Menu";
import Notifications from "@fabric-kit/icons/Notifications";
import { FabricFlex, FabricHide, FabricText } from "@fabric-kit/primitives";
import { radius, textVariantStyle, useBreakpoint, useSafeThemeMode } from "@fabric-kit/theme";
import { Tooltip } from "@mui/material";
import React, { useState } from "react";
import type { FabricTopBarProps } from "../types";
import { TOPBAR_ACTION_SX, TOPBAR_HEIGHT } from "../types";
import { FabricAppSwitcher } from "./FabricAppSwitcher";
import { FabricUserMenu } from "./FabricUserMenu";

/** Clickable icon button with optional badge, used internally by FabricTopBar. */
function IconSlot({
  onClick,
  children,
  testId,
  badge,
  title,
}: {
  onClick?: () => void;
  children: React.ReactNode;
  testId?: string;
  badge?: number;
  title: string;
}) {
  const content = (
    <FabricIconButton
      onClick={onClick}
      data-testid={testId}
      aria-label={badge ? `${title} (${badge})` : title}
      sx={{
        ...TOPBAR_ACTION_SX,
        "&:hover": {
          bgcolor: "var(--mui-palette-action-hover)",
          color: "var(--mui-palette-text-primary)",
        },
      }}
    >
      {children}
    </FabricIconButton>
  );

  let result = content;

  // The count: a small pill in the brand color, ringed with the bar's color so it
  // stands clear of the icon.
  if (badge != null && badge > 0) {
    result = (
      <FabricBadge
        badgeContent={badge}
        max={99}
        sx={(theme) => ({
          "& .MuiBadge-badge": {
            ...textVariantStyle(theme, "uiXxs"),
            fontWeight: fontWeight.semiBold,
            top: 4,
            right: 4,
            transform: "translate(50%, -50%)",
            minWidth: 16,
            height: 16,
            padding: "0 4px",
            borderRadius: radius.full,
            bgcolor: "var(--mui-palette-primary-main)",
            color: "var(--mui-palette-primary-contrastText)",
            boxShadow: "0 0 0 2px var(--mui-palette-background-paper)",
            pointerEvents: "none",
          },
        })}
      >
        {result}
      </FabricBadge>
    );
  }

  if (title) {
    return <Tooltip title={title}>{result}</Tooltip>;
  }

  return result;
}

/**
 * Application top bar with title, search slot, notification bell, app switcher, and user menu.
 *
 * On mobile the hamburger icon appears when `onSidebarToggle` is provided.
 * Search is hidden below the `md` breakpoint.
 *
 * @example
 * ```tsx
 * <FabricTopBar
 *   appTitle="Acme Console"
 *   user={currentUser}
 *   notificationCount={5}
 *   onNotificationClick={() => setDrawerOpen(true)}
 *   appSwitcherItems={apps}
 *   actions={[{ id: "help", label: "Help", icon: <HelpOutline />, onClick: openHelp }]}
 *   renderSearch={() => <FabricGlobalSearch onSearch={search} />}
 * />
 * ```
 */
export const FabricTopBar = React.forwardRef<HTMLDivElement, FabricTopBarProps>(
  function FabricTopBar(
    {
      appTitle,
      renderSearch,
      user,
      onUserMenuAction,
      notificationCount,
      onNotificationClick,
      appSwitcherItems,
      actions,
      showNotifications = true,
      showThemeToggle = true,
      themeMode,
      onThemeToggleClick,
      onSidebarToggle,
      sx,
    },
    ref,
  ) {
    const isMobile = useBreakpoint("down", "md");
    const themeContext = useSafeThemeMode();
    const [internalMode, setInternalMode] = useState<"light" | "dark">("light");

    const activeMode = themeMode ?? themeContext?.resolvedMode ?? internalMode;
    const isDark = activeMode === "dark";

    const handleThemeToggle = () => {
      if (onThemeToggleClick) {
        onThemeToggleClick();
      } else if (themeContext) {
        themeContext.setMode(isDark ? "light" : "dark");
      } else {
        setInternalMode(isDark ? "light" : "dark");
      }
    };

    return (
      <FabricFlex
        ref={ref}
        align="center"
        justify="space-between"
        sx={{
          boxSizing: "border-box",
          height: TOPBAR_HEIGHT,
          px: `${spacing.md}px`,
          gap: `${spacing.md}px`,
          bgcolor: "var(--mui-palette-background-paper)",
          borderBottom: "1px solid var(--mui-palette-divider)",
          flexShrink: 0,
          ...sx,
        }}
      >
        {/* Left section — hamburger (mobile) + title + search */}
        <FabricFlex align="center" gap="sm" sx={{ flex: 1, minWidth: 0 }}>
          {isMobile && onSidebarToggle && (
            <IconSlot onClick={onSidebarToggle} testId="sidebar-toggle" title="Toggle navigation">
              <MenuIcon />
            </IconSlot>
          )}

          <FabricText
            textVariant="uiLg"
            truncate
            sx={{
              px: `${spacing.xs}px`,
              flexShrink: 0,
              maxWidth: 280,
              fontWeight: fontWeight.semiBold,
              color: "var(--mui-palette-text-primary)",
            }}
          >
            {appTitle}
          </FabricText>

          {renderSearch && (
            <FabricHide below="md" sx={{ flex: 1, minWidth: 0 }}>
              <FabricFlex sx={{ maxWidth: 520, mx: "auto" }}>{renderSearch()}</FabricFlex>
            </FabricHide>
          )}
        </FabricFlex>

        {/* Right section — action icons */}
        <FabricFlex align="center" gap="xs" sx={{ flexShrink: 0 }}>
          {actions?.map((action) => (
            <IconSlot
              key={action.id}
              onClick={action.onClick}
              testId={`topbar-action-${action.id}`}
              badge={action.badge}
              title={action.label}
            >
              {action.icon}
            </IconSlot>
          ))}

          {showThemeToggle && (
            <IconSlot
              onClick={handleThemeToggle}
              testId="theme-toggle"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconSlot>
          )}

          {showNotifications && (
            <IconSlot
              onClick={onNotificationClick}
              testId="notification-bell"
              badge={notificationCount}
              title="Notifications"
            >
              <Notifications />
            </IconSlot>
          )}

          {appSwitcherItems && appSwitcherItems.length > 0 && (
            <FabricAppSwitcher items={appSwitcherItems} />
          )}

          {user && (
            <FabricFlex
              aria-hidden
              sx={{
                width: "1px",
                height: 24,
                mx: `${spacing.xs}px`,
                bgcolor: "var(--mui-palette-divider)",
              }}
            />
          )}
          <FabricUserMenu user={user} onAction={onUserMenuAction} />
        </FabricFlex>
      </FabricFlex>
    );
  },
);
