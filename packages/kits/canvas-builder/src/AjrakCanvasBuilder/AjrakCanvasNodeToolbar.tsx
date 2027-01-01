import { AjrakIconButton, AjrakTooltip } from "@ajrak/components";
import { fontSize, iconSize, spacing } from "@ajrak/design-tokens";
import CloseIcon from "@ajrak/icons/Close";
import DoneIcon from "@ajrak/icons/Done";
import EditIcon from "@ajrak/icons/Edit";
import { AjrakText } from "@ajrak/primitives";
import { radius, radiusTimes } from "@ajrak/theme";
import { Popover as AjrakPopover, Box } from "@mui/material";
import { NodeToolbar, Position } from "@xyflow/react";
import { type MouseEvent, type ReactNode, useState } from "react";
import { NodeDeleteIcon as DeleteIcon, NodeSettingsIcon as SettingsIcon } from "../icons/NodeIcons";
import type { CanvasNodeConfig } from "../types";
import { BADGE_OVERHANG_PX, BORDER_WIDTH_PX } from "../utils/geometry";

/** Public props for `AjrakCanvasNodeToolbar`. */
export type AjrakCanvasNodeToolbarProps<NodeConfig = unknown> = {
  nodeId: string;
  nodeConfig: CanvasNodeConfig<NodeConfig>;
  hasBadge?: boolean;
  onNodeDelete?: (nodeId: string) => void;
  onNodeConfigure?: (nodeId: string, nodeConfig: CanvasNodeConfig<NodeConfig>) => void;
  /** Opens the node's label editor. When set, the toolbar shows a "Rename node" button. */
  onNodeRename?: () => void;
  configureIcon?: ReactNode;
  renameIcon?: ReactNode;
  deleteIcon?: ReactNode;
  confirmIcon?: ReactNode;
  cancelIcon?: ReactNode;
  /** Extra actions rendered between configure and delete. */
  extraActions?: ReactNode;
};

// Buttons use the 24px `iconSize.xl` token so each action is a comfortable touch target;
// the glyphs stay at 12px as in the design.
const TOOLBAR_BUTTON_PX = iconSize.xl;
const TOOLBAR_ICON_PX = iconSize.xs;

const iconButtonSx = {
  minWidth: "auto",
  padding: `${spacing.xs}px`,
  borderRadius: radiusTimes(1.5),
  color: "var(--mui-palette-text-primary)",
  "&:hover": {
    backgroundColor: "var(--mui-palette-action-hover)",
  },
} as const;

const getToolbarButtonSx = (color: string) =>
  ({
    minWidth: "auto",
    width: `${TOOLBAR_BUTTON_PX}px`,
    height: `${TOOLBAR_BUTTON_PX}px`,
    padding: 0,
    borderRadius: radius.sm,
    color,
    "& .MuiSvgIcon-root": { fontSize: `${TOOLBAR_ICON_PX}px` },
    "&:hover": {
      backgroundColor: "var(--mui-palette-action-hover)",
    },
  }) as const;

/** Toolbar renderer for node configure/delete actions. */
export const AjrakCanvasNodeToolbar = <NodeConfig,>({
  nodeId,
  nodeConfig,
  hasBadge = false,
  onNodeDelete,
  onNodeConfigure,
  onNodeRename,
  configureIcon,
  renameIcon,
  deleteIcon,
  confirmIcon,
  cancelIcon,
  extraActions,
}: AjrakCanvasNodeToolbarProps<NodeConfig>) => {
  const resolvedConfigureIcon = configureIcon ?? <SettingsIcon />;
  const resolvedDeleteIcon = deleteIcon ?? <DeleteIcon />;
  const resolvedRenameIcon = renameIcon ?? <EditIcon />;
  const resolvedConfirmIcon = confirmIcon ?? <DoneIcon fontSize="small" />;
  const resolvedCancelIcon = cancelIcon ?? <CloseIcon fontSize="small" />;

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);

  const handleDeleteClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleConfirmDelete = () => {
    onNodeDelete?.(nodeId);
    handleClose();
  };

  return (
    <NodeToolbar
      position={Position.Top}
      align="center"
      offset={spacing.sm + (hasBadge ? BADGE_OVERHANG_PX : 0)}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0,
          padding: 0,
          border: `${BORDER_WIDTH_PX.thin}px solid var(--mui-palette-divider)`,
          borderRadius: radius.sm,
          backgroundColor: "var(--mui-palette-background-paper)",
        }}
      >
        <AjrakTooltip title="Configure node">
          <AjrakIconButton
            size="small"
            sx={getToolbarButtonSx("var(--mui-palette-primary-main)")}
            aria-label="Configure node"
            onClick={() => onNodeConfigure?.(nodeId, nodeConfig)}
          >
            {resolvedConfigureIcon}
          </AjrakIconButton>
        </AjrakTooltip>

        {onNodeRename && (
          <AjrakTooltip title="Rename node">
            <AjrakIconButton
              size="small"
              sx={getToolbarButtonSx("var(--mui-palette-text-primary)")}
              aria-label="Rename node"
              onClick={onNodeRename}
            >
              {resolvedRenameIcon}
            </AjrakIconButton>
          </AjrakTooltip>
        )}

        {extraActions}

        <AjrakTooltip title="Delete node">
          <AjrakIconButton
            size="small"
            sx={getToolbarButtonSx("var(--mui-palette-error-main)")}
            aria-label="Delete node"
            onClick={handleDeleteClick}
          >
            {resolvedDeleteIcon}
          </AjrakIconButton>
        </AjrakTooltip>
      </Box>

      {open && (
        <AjrakPopover
          id={nodeId}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
        >
          <Box
            sx={{
              padding: `${spacing.md}px`,
              borderRadius: radius.lg,
              display: "flex",
              gap: `${spacing.sm}px`,
              alignItems: "center",
            }}
          >
            <AjrakText component="span" sx={{ fontSize: fontSize.sm }}>
              Are you sure you want to delete?
            </AjrakText>
            <AjrakTooltip title="Confirm delete">
              <AjrakIconButton
                size="small"
                sx={iconButtonSx}
                aria-label="Confirm delete"
                onClick={handleConfirmDelete}
              >
                {resolvedConfirmIcon}
              </AjrakIconButton>
            </AjrakTooltip>
            <AjrakTooltip title="Cancel">
              <AjrakIconButton
                size="small"
                sx={iconButtonSx}
                aria-label="Cancel delete"
                onClick={handleClose}
              >
                {resolvedCancelIcon}
              </AjrakIconButton>
            </AjrakTooltip>
          </Box>
        </AjrakPopover>
      )}
    </NodeToolbar>
  );
};
