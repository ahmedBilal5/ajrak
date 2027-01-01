import { AjrakAvatar, AjrakMenu, type AjrakMenuItem } from "@ajrak/components";
import { iconSize, spacing } from "@ajrak/design-tokens";
import LogoutIcon from "@ajrak/icons/Logout";
import PersonIcon from "@ajrak/icons/Person";
import { AjrakFlex, AjrakText } from "@ajrak/primitives";
import { radius } from "@ajrak/theme";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { useState } from "react";
import type { UserInfo } from "../types";

/** Hidden on screen, still read by screen readers. */
const srOnly = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
} as const;

export interface AjrakUserMenuProps {
  user?: UserInfo;
  onAction?: (action: string) => void;
}

/**
 * Avatar and name button that opens a dropdown with profile and sign-out actions.
 *
 * Dispatches `'profile'` or `'signout'` via `onAction`.
 */
export function AjrakUserMenu({ user, onAction }: AjrakUserMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const fullName = user ? `${user.firstName} ${user.lastName}` : undefined;

  const menuItems: AjrakMenuItem[] = [
    ...(user
      ? [
          {
            label: (
              <AjrakFlex direction="column" sx={{ py: 0.5 }}>
                <AjrakText textVariant="uiMd" color="var(--mui-palette-text-primary)">
                  {fullName}
                </AjrakText>
                <AjrakText textVariant="bodySm" color="var(--mui-palette-text-secondary)">
                  {user.email}
                </AjrakText>
              </AjrakFlex>
            ),
            disabled: true,
            divideAfter: true,
            sx: { opacity: 1, "&.Mui-disabled": { opacity: 1 } },
          } satisfies AjrakMenuItem,
        ]
      : []),
    {
      label: "View profile",
      icon: <PersonIcon fontSize="small" />,
      onClick: () => {
        onAction?.("profile");
        setAnchorEl(null);
      },
    },
    {
      label: "Sign out",
      icon: <LogoutIcon fontSize="small" />,
      onClick: () => {
        onAction?.("signout");
        setAnchorEl(null);
      },
    },
  ];

  return (
    <>
      {/* Header: 24px yellow initials avatar followed by the user's name. */}
      {/* Not an icon button: with a user it shows their name, which also names the button
          (the avatar is hidden), so voice-control users can say what they see. */}
      <ButtonBase
        aria-label={fullName ? undefined : "Account menu"}
        aria-haspopup="menu"
        aria-expanded={anchorEl ? true : undefined}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          gap: `${spacing.sm}px`,
          minHeight: 40,
          minWidth: 40,
          px: `${spacing.xs}px`,
          borderRadius: radius.md,
          justifyContent: "center",
          "&:hover": { backgroundColor: "var(--mui-palette-action-hover)" },
          "&.Mui-focusVisible": {
            outline: "2px solid var(--mui-palette-primary-main)",
            outlineOffset: 2,
          },
        }}
      >
        {/* Decorative: the initials repeat the name beside them. */}
        <AjrakAvatar
          name={fullName}
          src={user?.profilePic}
          size="sm"
          appearance="default"
          aria-hidden="true"
        >
          {!user ? <PersonIcon sx={{ fontSize: iconSize.sm }} /> : undefined}
        </AjrakAvatar>
        {fullName && (
          // On phones the name is only visually hidden, so it still names the button.
          <Box
            component="span"
            sx={(theme) => ({
              display: "inline-flex",
              [theme.breakpoints.down("md")]: srOnly,
            })}
          >
            <AjrakText
              textVariant="pageTitleLg"
              sx={{
                color: "var(--mui-palette-text-primary)",
                textTransform: "none",
                whiteSpace: "nowrap",
              }}
            >
              {fullName}
            </AjrakText>
          </Box>
        )}
      </ButtonBase>

      <AjrakMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        items={menuItems}
      />
    </>
  );
}
