import { AjrakBadge, AjrakIconButton } from "@ajrak/components";
import { fontWeight, spacing } from "@ajrak/design-tokens";
import DarkModeOutlinedIcon from "@ajrak/icons/DarkModeOutlined";
import LightModeOutlinedIcon from "@ajrak/icons/LightModeOutlined";
import MenuIcon from "@ajrak/icons/Menu";
import Notifications from "@ajrak/icons/Notifications";
import { AjrakFlex, AjrakHide, AjrakText } from "@ajrak/primitives";
import { radius, textVariantStyle, useBreakpoint, useSafeThemeMode } from "@ajrak/theme";
import { Tooltip } from "@mui/material";
import React, { useState } from "react";
import type { AjrakTopBarProps } from "../types";
import { TOPBAR_ACTION_SX, TOPBAR_HEIGHT } from "../types";
import { AjrakAppSwitcher } from "./AjrakAppSwitcher";
import { AjrakUserMenu } from "./AjrakUserMenu";

/** Clickable icon button with optional badge, used internally by AjrakTopBar. */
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
    <AjrakIconButton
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
    </AjrakIconButton>
  );

  let result = content;

  // The count: a small pill in the brand color, ringed with the bar's color so it
  // stands clear of the icon.
  if (badge != null && badge > 0) {
    result = (
      <AjrakBadge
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
      </AjrakBadge>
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
 * <AjrakTopBar
 *   appTitle="Acme Console"
 *   user={currentUser}
 *   notificationCount={5}
 *   onNotificationClick={() => setDrawerOpen(true)}
 *   appSwitcherItems={apps}
 *   actions={[{ id: "help", label: "Help", icon: <HelpOutline />, onClick: openHelp }]}
 *   renderSearch={() => <AjrakGlobalSearch onSearch={search} />}
 * />
 * ```
 */
export const AjrakTopBar = React.forwardRef<HTMLDivElement, AjrakTopBarProps>(function AjrakTopBar(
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
    <AjrakFlex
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
      <AjrakFlex align="center" gap="sm" sx={{ flex: 1, minWidth: 0 }}>
        {isMobile && onSidebarToggle && (
          <IconSlot onClick={onSidebarToggle} testId="sidebar-toggle" title="Toggle navigation">
            <MenuIcon />
          </IconSlot>
        )}

        <AjrakText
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
        </AjrakText>

        {renderSearch && (
          <AjrakHide below="md" sx={{ flex: 1, minWidth: 0 }}>
            <AjrakFlex sx={{ maxWidth: 520, mx: "auto" }}>{renderSearch()}</AjrakFlex>
          </AjrakHide>
        )}
      </AjrakFlex>

      {/* Right section — action icons */}
      <AjrakFlex align="center" gap="xs" sx={{ flexShrink: 0 }}>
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
          <AjrakAppSwitcher items={appSwitcherItems} />
        )}

        {user && (
          <AjrakFlex
            aria-hidden
            sx={{
              width: "1px",
              height: 24,
              mx: `${spacing.xs}px`,
              bgcolor: "var(--mui-palette-divider)",
            }}
          />
        )}
        <AjrakUserMenu user={user} onAction={onUserMenuAction} />
      </AjrakFlex>
    </AjrakFlex>
  );
});
