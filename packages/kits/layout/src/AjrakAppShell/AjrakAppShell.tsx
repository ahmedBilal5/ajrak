import { AjrakFlex, AjrakStack } from "@ajrak/primitives";
import { useBreakpoint } from "@ajrak/theme";
import React, { useCallback, useRef, useState } from "react";
import { AjrakSidebar } from "../AjrakSidebar";
import { AjrakTopBar } from "../AjrakTopBar";
import type { AjrakAppShellProps } from "../types";
import { SIDEBAR_WIDTH_COLLAPSED, SIDEBAR_WIDTH_OPEN } from "../types";

/**
 * Full application shell composing `AjrakSidebar`, `AjrakTopBar`, and a content area.
 *
 * Manages sidebar open/close state internally (uncontrolled) or via
 * `sidebarOpen`/`onSidebarOpenChange` (controlled). On mobile the sidebar
 * collapses to a temporary overlay and the top bar shows a hamburger toggle.
 *
 * @example
 * ```tsx
 * <AjrakAppShell
 *   sidebarProps={{ items: navItems, selectedKey: 'home' }}
 *   topBarProps={{ appTitle: 'My App', user }}
 *   bannerSlot={<AjrakBanner fixed={false} message="Scheduled maintenance Sunday 02:00 UTC" />}
 * >
 *   <PageContent />
 * </AjrakAppShell>
 * ```
 */
export function AjrakAppShell({
  sidebarProps,
  topBarProps,
  children,
  bannerSlot,
  footerSlot,
  sidebarOpen: controlledOpen,
  onSidebarOpenChange,
}: AjrakAppShellProps) {
  const [internalOpen, setInternalOpen] = useState(true);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const isMobile = useBreakpoint("down", "md");
  const bannerRef = useRef<HTMLDivElement>(null);
  const [bannerHeight, setBannerHeight] = React.useState(0);

  React.useEffect(() => {
    if (!bannerRef.current) {
      setBannerHeight(0);
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      setBannerHeight(entry.contentRect.height);
    });
    observer.observe(bannerRef.current);
    setBannerHeight(bannerRef.current.offsetHeight);
    return () => observer.disconnect();
  }, []);

  const handleToggle = useCallback(() => {
    const next = !open;
    if (isControlled) {
      onSidebarOpenChange?.(next);
    } else {
      setInternalOpen(next);
    }
  }, [open, isControlled, onSidebarOpenChange]);

  const sidebarWidth = isMobile ? 0 : open ? SIDEBAR_WIDTH_OPEN : SIDEBAR_WIDTH_COLLAPSED;

  return (
    <AjrakStack sx={{ minHeight: "100vh" }}>
      {/* Banner slot (e.g. AjrakBanner) */}
      {bannerSlot && (
        <AjrakFlex
          ref={bannerRef}
          sx={{
            flexShrink: 0,
            zIndex: (theme) => theme.zIndex.drawer + 2,
            // The banner fills the row, so a long message truncates instead of overflowing.
            "& > *": { flex: "1 1 auto", minWidth: 0 },
          }}
        >
          {bannerSlot}
        </AjrakFlex>
      )}

      <AjrakStack sx={{ flex: 1 }}>
        {/* Sidebar */}
        <AjrakSidebar
          {...sidebarProps}
          open={open}
          onToggle={handleToggle}
          bannerOffset={bannerHeight}
        />

        {/* Main content area */}
        <AjrakStack
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            ml: isMobile ? 0 : `${sidebarWidth}px`,
            transition: (theme) =>
              theme.transitions.create("margin-left", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
          }}
        >
          <AjrakTopBar {...topBarProps} onSidebarToggle={isMobile ? handleToggle : undefined} />

          <AjrakFlex sx={{ flex: 1, overflow: "auto", flexDirection: "column" }}>
            <AjrakFlex sx={{ flex: 1, minHeight: 0, flexDirection: "column" }}>
              {children}
            </AjrakFlex>
            {footerSlot}
          </AjrakFlex>
        </AjrakStack>
      </AjrakStack>
    </AjrakStack>
  );
}
