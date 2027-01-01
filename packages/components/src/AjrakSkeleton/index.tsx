import { radius } from "@ajrak/theme";
/**
 * AjrakSkeleton — the design-system content-loading placeholder.
 *
 * Extends MUI `Skeleton` with six ready-made layouts, so you name what is
 * loading instead of composing raw skeletons by hand.
 *
 * The four MUI variants (`text`, `rectangular`, `rounded`, `circular`)
 * pass through untouched. The six Ajrak variants — `card` (default),
 * `row`, `listItem`, `tableRow`, `field`, `editor` — render an inner layout
 * built from `@ajrak/primitives` with sizes from `@ajrak/design-tokens`.
 *
 * `variant` defaults to `"card"`, so `<AjrakSkeleton count={6} />` is a
 * full card-grid placeholder. `animation` defaults to `"wave"`.
 *
 * `count?: number` (default `1`) repeats the variant N times inside a
 * `<AjrakStack gap="md">`.
 *
 * Composed variants forward the ref to the outer wrapper Stack (`HTMLDivElement`);
 * MUI variants forward to the Skeleton root (`HTMLSpanElement`).
 *
 * @example Basic card grid placeholder (6 tiles)
 * ```tsx
 * <AjrakSkeleton count={6} />
 * ```
 *
 * @example Table row placeholder
 * ```tsx
 * <AjrakSkeleton variant="tableRow" count={10} />
 * ```
 *
 * @example Raw MUI passthrough (unchanged behavior)
 * ```tsx
 * <AjrakSkeleton variant="text" width="60%" height={16} />
 * ```
 */

import { AjrakInline, AjrakStack } from "@ajrak/primitives";
import Skeleton, { type SkeletonProps } from "@mui/material/Skeleton";
import type { SxProps, Theme } from "@mui/material/styles";
import React, { forwardRef, memo, type ReactNode } from "react";

export type AjrakSkeletonVariant =
  | "card"
  | "row"
  | "listItem"
  | "tableRow"
  | "field"
  | "editor"
  | "text"
  | "rectangular"
  | "rounded"
  | "circular";

export interface AjrakSkeletonProps extends Omit<SkeletonProps, "variant" | "children"> {
  /**
   * A Ajrak layout variant or an MUI passthrough variant. Defaults to `"card"`.
   */
  variant?: AjrakSkeletonVariant;
  /**
   * Repeat the variant N times inside a `<AjrakStack gap="md">`.
   * @default 1
   */
  count?: number;
}

const MUI_VARIANTS: ReadonlySet<AjrakSkeletonVariant> = new Set([
  "text",
  "rectangular",
  "rounded",
  "circular",
]);

type AnimationValue = SkeletonProps["animation"];

// Ajrak's composed layouts.
function renderComposed(variant: AjrakSkeletonVariant, animation: AnimationValue): ReactNode {
  switch (variant) {
    case "card":
      return (
        <>
          <Skeleton
            variant="rounded"
            width="100%"
            height={200}
            animation={animation}
            sx={{ borderRadius: radius.xl }}
          />
          <Skeleton variant="text" width="80%" height={24} animation={animation} />
          <Skeleton variant="text" width="60%" height={20} animation={animation} />
          <AjrakInline gap="sm" sx={SPACE_BETWEEN_SX}>
            <Skeleton variant="text" width="30%" height={24} animation={animation} />
            <Skeleton variant="rounded" width={80} height={24} animation={animation} />
          </AjrakInline>
          <Skeleton variant="rounded" width="100%" height={28} animation={animation} />
        </>
      );

    case "row":
      return (
        <AjrakInline gap="md" sx={ROW_ALIGN_SX}>
          <Skeleton variant="rounded" width={60} height={60} animation={animation} />
          <AjrakStack gap="xs" sx={FLEX_ONE_SX}>
            <Skeleton variant="text" width="60%" height={18} animation={animation} />
            <Skeleton variant="text" width="40%" height={14} animation={animation} />
          </AjrakStack>
          <Skeleton variant="text" width={60} height={18} animation={animation} />
          <Skeleton variant="rounded" width={50} height={32} animation={animation} />
        </AjrakInline>
      );

    case "listItem":
      return (
        <AjrakInline gap="sm" sx={ROW_ALIGN_SX}>
          <Skeleton variant="circular" width={16} height={16} animation={animation} />
          <Skeleton variant="text" width="60%" height={16} animation={animation} />
        </AjrakInline>
      );

    case "tableRow":
      return (
        <AjrakInline gap="md" sx={ROW_ALIGN_SX}>
          <Skeleton variant="text" width="20%" height={20} animation={animation} />
          <Skeleton variant="text" width="30%" height={20} animation={animation} />
          <Skeleton variant="text" width="15%" height={20} animation={animation} />
          <Skeleton variant="text" width="25%" height={20} animation={animation} />
        </AjrakInline>
      );

    case "field":
      return (
        <Skeleton
          variant="rounded"
          width="100%"
          height={40}
          animation={animation}
          sx={{ borderRadius: radius.md }}
        />
      );

    case "editor":
      return (
        <Skeleton
          variant="rounded"
          width="100%"
          height={400}
          animation={animation}
          sx={{ borderRadius: radius.md }}
        />
      );

    default:
      return null;
  }
}

const SPACE_BETWEEN_SX: SxProps<Theme> = {
  alignItems: "center",
  justifyContent: "space-between",
};
const ROW_ALIGN_SX: SxProps<Theme> = { alignItems: "center" };
const FLEX_ONE_SX: SxProps<Theme> = { flex: 1 };

const AjrakSkeletonImpl = forwardRef<HTMLElement, AjrakSkeletonProps>(function AjrakSkeleton(
  { variant = "card", count = 1, animation = "wave", sx, ...rest },
  ref,
) {
  // MUI variants — pass through to a single Skeleton root.
  if (MUI_VARIANTS.has(variant)) {
    const muiVariant = variant as SkeletonProps["variant"];
    if (count > 1) {
      return (
        <AjrakStack ref={ref as React.Ref<HTMLDivElement>} gap="sm" sx={sx as SxProps<Theme>}>
          {Array.from({ length: count }).map((_, i) => (
            <Skeleton key={i} variant={muiVariant} animation={animation} {...rest} />
          ))}
        </AjrakStack>
      );
    }
    return (
      <Skeleton
        ref={ref as React.Ref<HTMLSpanElement>}
        variant={muiVariant}
        animation={animation}
        sx={sx}
        {...rest}
      />
    );
  }

  // Composed variants — wrap in AjrakStack and render the semantic layout.
  const content = renderComposed(variant, animation);
  return (
    <AjrakStack
      ref={ref as React.Ref<HTMLDivElement>}
      gap={count > 1 ? "md" : "sm"}
      sx={sx as SxProps<Theme>}
    >
      {count > 1
        ? Array.from({ length: count }).map((_, i) => (
            <AjrakStack key={i} gap="sm">
              {content}
            </AjrakStack>
          ))
        : content}
    </AjrakStack>
  );
});

AjrakSkeletonImpl.displayName = "AjrakSkeleton";

export const AjrakSkeleton = memo(AjrakSkeletonImpl);
