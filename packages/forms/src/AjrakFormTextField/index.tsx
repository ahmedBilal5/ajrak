import type { AjrakTextFieldProps } from "@ajrak/components";
import { AjrakTextField } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Props for the controlled AjrakTextField binding. Value and change are owned by the form. */
export type AjrakFormTextFieldProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakTextFieldProps,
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
/** React Hook Form binding for AjrakTextField, with validation feedback and focus support. */
export function AjrakFormTextField<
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
}: AjrakFormTextFieldProps<T, N, TOutput>) {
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
        <AjrakTextField
          {...props}
          value={field.value ?? ""}
          onChange={field.onChange}
          name={field.name}
          disabled={field.disabled}
          error={error}
          helperText={helperText}
        />
      )}
    </AjrakFormField>
  );
}
