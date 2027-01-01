/**
 * AjrakPageHeader — the top of a page: where you are, what this page is, its status,
 * and what you can do here.
 *
 * Slots, top to bottom: breadcrumbs; a row with an optional back button and icon, the
 * title with a status next to it, a description and a meta line, and on the right the
 * page's actions plus an overflow menu; then optional tabs. On narrow screens the
 * actions wrap under the title.
 *
 * @example
 * ```tsx
 * <AjrakPageHeader
 *   breadcrumbs={[{ label: "Invoices", href: "/invoices" }, { label: "INV-1042" }]}
 *   title="INV-1042"
 *   status={<AjrakTag variant="color" color="warning" label="Overdue" />}
 *   meta="Acme · Due 12 March 2026"
 *   actions={<AjrakButton variant="contained">Record payment</AjrakButton>}
 *   moreActions={[{ label: "Duplicate" }, { label: "Delete", divideAfter: false }]}
 * />
 * ```
 */

import {
  type AjrakBreadcrumbItem,
  AjrakBreadcrumbs,
  AjrakIconButton,
  AjrakMenuButton,
  type AjrakMenuItem,
  type AjrakTabItem,
  AjrakTabs,
} from "@ajrak/components";
import { spacing, zIndex } from "@ajrak/design-tokens";
import ArrowBack from "@ajrak/icons/ArrowBack";
import MoreHoriz from "@ajrak/icons/MoreHoriz";
import { AjrakFlex, AjrakInline, AjrakStack, AjrakText } from "@ajrak/primitives";
import type { SxProps, Theme } from "@mui/material/styles";
import { forwardRef, type HTMLAttributes, memo, type ReactNode, type SyntheticEvent } from "react";

/** Tabs under the header, for pages split into sections ("Overview", "Activity"). */
export interface AjrakPageHeaderTabs {
  /** Tab definitions, as for `AjrakTabs`. */
  items: AjrakTabItem[];
  /** The selected tab's value. */
  value: string;
  /** Called with the new tab's value. */
  onChange: (event: SyntheticEvent, value: string) => void;
}

export interface AjrakPageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The page title. */
  title: ReactNode;
  /** One line on what the page is for. */
  description?: ReactNode;
  /** Trail back to parent pages. The last item is the current page. */
  breadcrumbs?: AjrakBreadcrumbItem[];
  /** Shows a back button before the title. Use it when there are no breadcrumbs. */
  onBack?: () => void;
  /** Accessible name of the back button. @default "Back" */
  backLabel?: string;
  /** Icon or avatar before the title, e.g. a customer's logo. */
  icon?: ReactNode;
  /** Status next to the title, usually a `AjrakTag` or `AjrakProgressChip`. */
  status?: ReactNode;
  /** Small secondary line under the title: owner, dates, IDs. */
  meta?: ReactNode;
  /** Page actions on the right, primary action last. Usually one or two buttons. */
  actions?: ReactNode;
  /** Less common actions, in a "More actions" menu after `actions`. */
  moreActions?: AjrakMenuItem[];
  /** Accessible name of the overflow menu button. @default "More actions" */
  moreActionsLabel?: string;
  /** Tabs under the header. */
  tabs?: AjrakPageHeaderTabs;
  /** Line under the header when there are no tabs. @default false */
  divider?: boolean;
  /** Keep the header at the top of the scroll container. @default false */
  sticky?: boolean;
  /** Heading element for the title. @default "h1" */
  titleComponent?: "h1" | "h2" | "h3";
  /** System styles on the root `<header>`. */
  sx?: SxProps<Theme>;
}

const AjrakPageHeaderImpl = forwardRef<HTMLElement, AjrakPageHeaderProps>(function AjrakPageHeader(
  {
    title,
    description,
    breadcrumbs,
    onBack,
    backLabel = "Back",
    icon,
    status,
    meta,
    actions,
    moreActions,
    moreActionsLabel = "More actions",
    tabs,
    divider = false,
    sticky = false,
    titleComponent = "h1",
    sx,
    ...rest
  },
  ref,
) {
  const hasActions = Boolean(actions) || Boolean(moreActions?.length);

  return (
    <AjrakStack
      ref={ref}
      component="header"
      gap="md"
      sx={[
        {
          pt: `${spacing.lg}px`,
          pb: tabs ? 0 : `${spacing.lg}px`,
          ...(divider && !tabs && { borderBottom: "1px solid var(--mui-palette-divider)" }),
          ...(sticky && {
            position: "sticky",
            top: 0,
            zIndex: zIndex.sticky,
            backgroundColor: "var(--mui-palette-background-default)",
          }),
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    >
      {breadcrumbs && breadcrumbs.length > 0 && <AjrakBreadcrumbs items={breadcrumbs} />}

      <AjrakFlex align="flex-start" gap="md" sx={{ flexWrap: "wrap", rowGap: `${spacing.md}px` }}>
        <AjrakFlex align="flex-start" gap="md" sx={{ flex: "1 1 320px", minWidth: 0 }}>
          {onBack && (
            <AjrakIconButton aria-label={backLabel} onClick={onBack} sx={{ mt: "2px" }}>
              <ArrowBack />
            </AjrakIconButton>
          )}
          {icon && (
            <AjrakFlex aria-hidden align="center" sx={{ flexShrink: 0, mt: "2px" }}>
              {icon}
            </AjrakFlex>
          )}
          <AjrakStack gap="xs" sx={{ minWidth: 0 }}>
            <AjrakInline gap="sm" sx={{ rowGap: `${spacing.xs}px` }}>
              <AjrakText
                component={titleComponent}
                textVariant="headingXl"
                color="text.primary"
                sx={{ m: 0, overflowWrap: "anywhere" }}
              >
                {title}
              </AjrakText>
              {status}
            </AjrakInline>
            {description && (
              <AjrakText component="div" textVariant="bodyMd" color="text.secondary">
                {description}
              </AjrakText>
            )}
            {meta && (
              <AjrakText component="div" textVariant="bodySm" color="text.secondary">
                {meta}
              </AjrakText>
            )}
          </AjrakStack>
        </AjrakFlex>

        {hasActions && (
          <AjrakInline gap="sm" sx={{ flexShrink: 0, ml: "auto" }}>
            {actions}
            {moreActions && moreActions.length > 0 && (
              <AjrakMenuButton
                items={moreActions}
                icon={<MoreHoriz />}
                tooltip={moreActionsLabel}
                triggerButtonProps={{ "aria-label": moreActionsLabel }}
              />
            )}
          </AjrakInline>
        )}
      </AjrakFlex>

      {tabs && (
        <AjrakTabs
          tabs={tabs.items}
          value={tabs.value}
          onChange={tabs.onChange}
          borderBottom
          aria-label={typeof title === "string" ? `${title} sections` : undefined}
        />
      )}
    </AjrakStack>
  );
});

AjrakPageHeaderImpl.displayName = "AjrakPageHeader";

/** The top of a page: breadcrumbs, title, status, actions and optional tabs. */
export const AjrakPageHeader = memo(AjrakPageHeaderImpl);
