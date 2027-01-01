import type { AjrakTagInputProps } from "@ajrak/components";
import { AjrakTagInput } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Props for the AjrakTagInput binding. Value and change are owned by the form. */
export type AjrakFormTagInputProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<AjrakTagInputProps, "value" | "onChange" | "onBlur" | "error" | "helperText"> & {
    helperText?: ReactNode;
  };

/**
 * React Hook Form binding for AjrakTagInput. The form value is a string array, with `[]` for none.
 */
export function AjrakFormTagInput<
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
}: AjrakFormTagInputProps<T, N, TOutput>) {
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
      {({ field, error, helperText }) => (
        <AjrakTagInput
          {...props}
          value={field.value ?? []}
          onChange={field.onChange}
          disabled={field.disabled}
          error={error}
          helperText={helperText}
        />
      )}
    </AjrakFormField>
  );
}
