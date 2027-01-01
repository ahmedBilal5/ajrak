/**
 * AjrakCheckboxGroup — the correct place for `<FormGroup>` semantics.
 *
 * A labelled group of checkboxes. Standalone `AjrakCheckbox`es render without a
 * group wrapper; use this when several checkboxes answer one question, so screen
 * readers announce the group label.
 *
 * Composition follows MUI's canonical pattern:
 *
 *     <FormControl>          ← ties the group's label to the inputs for a11y
 *       <FormLabel>          ← the group's accessible name
 *       <FormGroup>          ← the `role="group"` container
 *         <AjrakCheckbox />  ← individual controls
 *
 * The group provides layout (`row?: boolean`), a label, and helper text. Individual
 * `<AjrakCheckbox>` children retain full control of their state — the group does NOT
 * try to own the values. Consumers who want "select all" or "N of M selected" behavior
 * compose it themselves; those are product-specific patterns that don't belong in a
 * base component.
 *
 * @example
 * ```tsx
 * <AjrakCheckboxGroup
 *   label="Notifications"
 *   value={enabled}
 *   onChange={setEnabled}
 *   options={[
 *     { value: 'email', label: 'Email' },
 *     { value: 'sms',   label: 'SMS' },
 *     { value: 'push',  label: 'Push' },
 *   ]}
 * />
 * ```
 */

import { spacing } from "@ajrak/design-tokens";
import {
  FormControl,
  type FormControlProps,
  FormGroup,
  FormHelperText,
  FormLabel,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { forwardRef, memo, type ReactNode, useId } from "react";

export interface AjrakCheckboxGroupProps extends Omit<FormControlProps, "children"> {
  /** Group label — rendered inside `<FormLabel>` and wired to the group via `aria-labelledby`. */
  label?: ReactNode;
  /** Helper or error text rendered below the group. Announced via `aria-describedby`. */
  helperText?: ReactNode;
  /** Lay checkboxes out horizontally instead of stacked. */
  row?: boolean;
  /** Style overrides for the inner `<FormGroup>`. Group-level layout tuning lives here. */
  groupSx?: SxProps<Theme>;
  /** `<AjrakCheckbox>` instances (or any ReactNode). */
  children: ReactNode;
}

const AjrakCheckboxGroupImpl = forwardRef<HTMLDivElement, AjrakCheckboxGroupProps>(
  function AjrakCheckboxGroup(
    {
      label,
      helperText,
      row,
      groupSx,
      children,
      error,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      ...formControlProps
    },
    ref,
  ) {
    const labelId = useId();
    const helperId = useId();

    return (
      <FormControl ref={ref} error={error} {...formControlProps}>
        {label !== undefined && <FormLabel id={labelId}>{label}</FormLabel>}
        <FormGroup
          row={row}
          // AjrakCheckbox has no hit-area padding, so the group supplies the spacing between items.
          sx={[
            { gap: `${spacing.sm}px ${spacing.xl}px` },
            ...(Array.isArray(groupSx) ? groupSx : groupSx ? [groupSx] : []),
          ]}
          // MUI's FormGroup has no role, and the label and description only count on a group.
          role="group"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy ?? (label !== undefined ? labelId : undefined)}
          aria-describedby={helperText !== undefined ? helperId : undefined}
        >
          {children}
        </FormGroup>
        {helperText !== undefined && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
      </FormControl>
    );
  },
);

AjrakCheckboxGroupImpl.displayName = "AjrakCheckboxGroup";

export const AjrakCheckboxGroup = memo(AjrakCheckboxGroupImpl);
