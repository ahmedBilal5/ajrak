import { FabricAvatar } from "@fabric-kit/components";
import { fontWeight, spacing } from "@fabric-kit/design-tokens";
import { FabricFlex, FabricStack, FabricText } from "@fabric-kit/primitives";
import type React from "react";
import type { NotificationItem } from "../types";
import { NotificationActions } from "./NotificationActions";

/** Formats a timestamp as relative ("Just now", "5 minutes ago") or absolute date. */
function formatTimestamp(timestamp: string | Date): string {
  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp;
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;

  return (
    date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) +
    ", " +
    date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  );
}

/** Single notification row: the sender's avatar, then the sender and time, the message, and any actions. Unread rows are tinted and marked with a dot. */
export function NotificationListItem({
  item,
  onItemClick,
  onAction,
  onSenderClick,
  isActionLoading,
}: {
  item: NotificationItem;
  onItemClick?: (item: NotificationItem) => void;
  onAction?: (itemId: string | number, action: string) => void;
  onSenderClick?: (senderId: string) => void;
  isActionLoading?: boolean;
}) {
  const senderId = item.sender.id;
  const openSender =
    onSenderClick && senderId
      ? (e: React.MouseEvent) => {
          e.stopPropagation();
          onSenderClick(senderId);
        }
      : undefined;
  return (
    <FabricFlex
      component="li"
      gap="md"
      onClick={() => onItemClick?.(item)}
      sx={{
        position: "relative",
        px: `${spacing.lg}px`,
        py: `${spacing.md}px`,
        borderBottom: "1px solid var(--mui-palette-divider)",
        cursor: onItemClick ? "pointer" : "default",
        bgcolor: item.isRead
          ? "transparent"
          : "rgba(var(--mui-palette-primary-mainChannel) / 0.04)",
        "&:hover": {
          bgcolor: "var(--mui-palette-action-hover)",
        },
      }}
    >
      <FabricAvatar
        name={item.sender.name}
        src={item.sender.avatar}
        size="sm"
        onClick={openSender}
        sx={{ flexShrink: 0, ...(onSenderClick ? { cursor: "pointer" } : {}) }}
      />

      <FabricStack sx={{ flex: 1, minWidth: 0 }}>
        {/* Sender and time on one line */}
        <FabricFlex align="baseline" gap="sm" sx={{ pr: `${spacing.md}px` }}>
          <FabricText
            textVariant="uiMd"
            truncate
            sx={{
              fontWeight: fontWeight.semiBold,
              color: "var(--mui-palette-text-primary)",
              "&:hover": onSenderClick ? { color: "var(--mui-palette-primary-main)" } : undefined,
            }}
            onClick={openSender}
          >
            {item.sender.name}
          </FabricText>
          <FabricText
            component="time"
            textVariant="bodySm"
            sx={{ flexShrink: 0, ml: "auto", color: "var(--mui-palette-text-secondary)" }}
          >
            {formatTimestamp(item.timestamp)}
          </FabricText>
        </FabricFlex>

        {/* Content */}
        <FabricText
          textVariant="bodyMd"
          sx={{
            mt: "2px",
            color: "var(--mui-palette-text-primary)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {item.content}
          {item.context && ": "}
          {item.context && (
            <FabricText
              component="span"
              textVariant="uiMd"
              sx={{ fontWeight: fontWeight.semiBold }}
            >
              {item.context}
            </FabricText>
          )}
        </FabricText>

        {/* Action buttons */}
        <NotificationActions item={item} onAction={onAction} isLoading={isActionLoading} />
      </FabricStack>

      {/* Unread dot */}
      {!item.isRead && (
        <FabricFlex
          data-testid="unread-indicator"
          role="img"
          aria-label="Unread"
          sx={{
            position: "absolute",
            top: 20,
            right: `${spacing.lg}px`,
            width: 8,
            height: 8,
            borderRadius: "50%",
            bgcolor: "var(--mui-palette-primary-main)",
          }}
        />
      )}
    </FabricFlex>
  );
}
