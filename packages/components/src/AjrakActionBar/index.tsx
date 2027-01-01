/**
 * AjrakActionBar — the design-system page-header / toolbar strip.
 *
 * A header strip for pages, side panels, editors and filter drawers. It has
 * free-form left/right slots, a heading block (icon + text + chip + optional
 * inline editing), and `leftControls` / `rightControls` arrays rendered as
 * `AjrakButton`s.
 *
 * - `heading.text` accepts any `ReactNode`.
 * - The editable heading has an edit button (shown on hover or focus). The field confirms on
 *   Enter or the check button, and cancels on Escape.
 * - Height, padding, gap and the optional bottom border come from design tokens.
 *
 * @example
 * ```tsx
 * <AjrakActionBar
 *   heading={{ text: 'Products', variant: 'h5' }}
 *   rightControls={[
 *     { children: 'Import', variant: 'outlined', onClick: openImport },
 *     { children: 'New product', variant: 'contained', onClick: create },
 *   ]}
 * />
 * ```
 */

import { fontWeight, iconSize, spacing } from "@ajrak/design-tokens";
import EditOutlinedIcon from "@ajrak/icons/EditOutlined";
import { radius, textVariantStyle } from "@ajrak/theme";
import { Box, ButtonBase, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import React, { forwardRef, memo, type ReactNode, useState } from "react";
import { AjrakButton, type AjrakButtonProps } from "../AjrakButton";
import { EditableHeading } from "./EditableHeading";

export interface AjrakActionBarHeading {
  /** Heading content. */
  text?: ReactNode;
  /** Icon rendered before the text. */
  icon?: ReactNode;
  /** Chip / badge / progress rendered after the text. */
  chip?: ReactNode;
  /** Click handler on the heading. The heading becomes a button, reachable with Tab and run with Enter or Space. */
  onClick?: () => void;
  /** MUI Typography variant applied to the heading text. */
  variant?: React.ComponentProps<typeof Typography>["variant"];
  /**
   * Adds an edit button after the heading, shown on hover or focus. It swaps the text for a
   * field. Works when `text` is a string.
   */
  editable?: boolean;
  /** Accessible name of the edit button. @default "Edit title" */
  editLabel?: string;
  /**
   * Called when the user confirms an edit. Return a promise; a spinner
   * replaces the check icon while pending.
   */
  onEditComplete?: (newText: string) => unknown | Promise<unknown>;
}

export interface AjrakActionBarProps {
  /** Center-left heading block. */
  heading?: AjrakActionBarHeading;
  /** Free-form nodes rendered before / after the controls. */
  slots?: { left?: ReactNode; right?: ReactNode };
  /**
   * Buttons rendered on the left, after `slots.left`. Default to `size="small"`; text buttons get
   * a muted label color. Props passed per item win.
   */
  leftControls?: AjrakButtonProps[];
  /** Buttons rendered on the right, before `slots.right`. Same defaults as `leftControls`. */
  rightControls?: AjrakButtonProps[];
  /** Render a `1px` bottom border using `border.default`. Defaults to `false`. */
  bordered?: boolean;
  /** Bar height. Defaults to `52px`. */
  height?: number | string;
  /** Root `sx` — merged after DS defaults; consumer keys win. */
  sx?: SxProps<Theme>;
}

// Page-title style: heading font 16/18 SemiBold. Used when `heading.variant` is not set.
const PAGE_TITLE_SX: SxProps<Theme> = (theme) => ({
  ...textVariantStyle(theme, "pageTitleLg"),
  fontWeight: fontWeight.semiBold,
  lineHeight: 1.125,
  textTransform: "none",
});

// Text buttons in the bar use the muted header label color.
const TEXT_CONTROL_SX: SxProps<Theme> = { color: "var(--mui-palette-appShell-text)" };

function renderControls(controls: AjrakButtonProps[] | undefined) {
  if (!controls || controls.length === 0) return null;
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: `${spacing.xs}px` }}>
      {controls.map((control, idx) => {
        const isText = (control.variant ?? "text") === "text";
        const controlSx = Array.isArray(control.sx) ? control.sx : [control.sx];
        return (
          <AjrakButton
            key={idx}
            size="small"
            {...control}
            sx={isText ? [TEXT_CONTROL_SX, ...controlSx] : control.sx}
          />
        );
      })}
    </Box>
  );
}

const AjrakActionBarImpl = forwardRef<HTMLDivElement, AjrakActionBarProps>(function AjrakActionBar(
  { heading, slots, leftControls, rightControls, bordered = false, height = 52, sx },
  ref,
) {
  const [editMode, setEditMode] = useState(false);

  const dsSx: SxProps<Theme> = {
    display: "flex",
    width: "100%",
    height,
    justifyContent: "space-between",
    alignItems: "center",
    padding: `${spacing.md}px ${spacing.xl}px`,
    bgcolor: "var(--mui-palette-background-paper)",
    borderBottom: bordered ? `1px solid var(--mui-palette-divider)` : "none",
    boxSizing: "border-box",
  };
  const mergedSx: SxProps<Theme> = Array.isArray(sx) ? [dsSx, ...sx] : sx ? [dsSx, sx] : dsSx;

  const showEditable = heading?.editable && editMode;

  return (
    <Box ref={ref} sx={mergedSx}>
      {/* Left content */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: `${spacing.sm}px`,
          minWidth: 0,
        }}
      >
        {slots?.left}
        {renderControls(leftControls)}
        {heading && (
          <Box
            onClick={heading.onClick}
            {...(heading.onClick && {
              role: "button",
              tabIndex: 0,
              onKeyDown: (event: React.KeyboardEvent) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  heading.onClick?.();
                }
              },
            })}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: `${spacing.sm}px`,
              minWidth: 0,
              cursor: heading.onClick ? "pointer" : "default",
              "& > .MuiSvgIcon-root": { fontSize: iconSize.xl },
              "&:hover .AjrakActionBar-editButton, & .AjrakActionBar-editButton.Mui-focusVisible": {
                opacity: 1,
              },
            }}
          >
            {heading.icon}
            {showEditable ? (
              <EditableHeading
                text={typeof heading.text === "string" ? heading.text : ""}
                onEditComplete={async (newText) => {
                  await heading.onEditComplete?.(newText);
                  setEditMode(false);
                }}
                onCancel={() => setEditMode(false)}
              />
            ) : (
              <Typography
                variant={heading.variant}
                sx={[
                  {
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    color: "text.primary",
                  },
                  !heading.variant && PAGE_TITLE_SX,
                ]}
              >
                {heading.text}
              </Typography>
            )}
            {heading.chip && (
              <Box sx={{ display: "flex", alignItems: "center" }}>{heading.chip}</Box>
            )}
            {heading.editable && !showEditable && (
              <ButtonBase
                className="AjrakActionBar-editButton"
                aria-label={heading.editLabel ?? "Edit title"}
                onClick={(e) => {
                  e.stopPropagation();
                  setEditMode(true);
                }}
                onKeyDown={(e) => e.stopPropagation()}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: radius.sm,
                  opacity: 0,
                  transition: "opacity .15s",
                  color: "inherit",
                }}
              >
                <EditOutlinedIcon sx={{ fontSize: 18 }} />
              </ButtonBase>
            )}
          </Box>
        )}
      </Box>
      {/* Right content */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: `${spacing.sm}px`,
          flexShrink: 0,
        }}
      >
        {renderControls(rightControls)}
        {slots?.right}
      </Box>
    </Box>
  );
});

AjrakActionBarImpl.displayName = "AjrakActionBar";

export const AjrakActionBar = memo(AjrakActionBarImpl);
