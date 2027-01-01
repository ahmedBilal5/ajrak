import type { AjrakToggleButtonGroupProps } from "@ajrak/components";
import { AjrakToggleButtonGroup } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";
import { FieldFeedback } from "../internal/FieldFeedback";

/** Props for the controlled AjrakToggleButtonGroup binding. Value and change are owned by the form. */
export type AjrakFormToggleButtonGroupProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakToggleButtonGroupProps,
    | "ref"
    | "name"
    | "value"
    | "defaultValue"
    | "checked"
    | "defaultChecked"
    | "onChange"
    | "onBlur"
    | "onValueChange"
    | "onCheckedChange"
    | "error"
    | "helperText"
  > & { helperText?: ReactNode };
/** React Hook Form binding for AjrakToggleButtonGroup, with validation feedback and focus support. */
export function AjrakFormToggleButtonGroup<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
>({
  name,
  control,
  rules,
  defaultValue,
  shouldUnregister,
  disabled,
  helperText,
  rootRef,
  exact,
  ...props
}: AjrakFormToggleButtonGroupProps<T, N, TOutput>) {
  return (
    <AjrakFormField
      rootRef={rootRef}
      exact={exact}
      name={name}
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      shouldUnregister={shouldUnregister}
      disabled={disabled}
      helperText={helperText}
    >
      {({ field, error, helperText, describedBy }) => (
        <FieldFeedback
          error={error}
          helperText={helperText}
          id={describedBy}
          disabled={field.disabled}
        >
          <AjrakToggleButtonGroup
            {...props}
            value={field.value ?? (props.exclusive === false ? [] : null)}
            onChange={(_, value: unknown) => field.onChange(value)}
            aria-describedby={describedBy}
            aria-invalid={error}
            disabled={field.disabled}
          />
        </FieldFeedback>
      )}
    </AjrakFormField>
  );
}
