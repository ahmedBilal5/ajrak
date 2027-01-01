/**
 * AjrakDrawer — the design-system side drawer. Wraps MUI `Drawer` and defaults
 * to `anchor="right"`, where detail and filter panels usually open. Pass
 * `anchor="left" | "top" | "bottom"` to override.
 *
 * The full MUI `Drawer` prop surface (`open`, `onClose`, `variant`, `elevation`,
 * `hideBackdrop`, `ModalProps`, `PaperProps`, `SlideProps`, `transitionDuration`)
 * is preserved.
 *
 * @example
 * ```tsx
 * <AjrakDrawer open={open} onClose={() => setOpen(false)}>
 *   <AjrakStack gap="md" sx={{ p: 2, width: 320 }}>
 *     <AjrakText textVariant="headingSm">Filters</AjrakText>
 *     <AjrakTextField label="Search" />
 *   </AjrakStack>
 * </AjrakDrawer>
 * ```
 */

import { Drawer, type DrawerProps } from "@mui/material";
import { forwardRef, memo } from "react";

export type AjrakDrawerProps = DrawerProps;

const PAPER_SX = { backgroundImage: "none" } as const;

export const AjrakDrawer = memo(
  forwardRef<HTMLDivElement, AjrakDrawerProps>(({ anchor = "right", slotProps, ...rest }, ref) => {
    const consumerPaper = (slotProps?.paper as { sx?: object } | undefined) ?? {};
    const mergedSlotProps = {
      ...slotProps,
      paper: {
        ...consumerPaper,
        sx: { ...PAPER_SX, ...(consumerPaper.sx ?? {}) },
      },
    };
    return <Drawer ref={ref} anchor={anchor} slotProps={mergedSlotProps} {...rest} />;
  }),
);
AjrakDrawer.displayName = "AjrakDrawer";
