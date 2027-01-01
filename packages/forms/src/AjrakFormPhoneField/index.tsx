import type { AjrakPhoneFieldProps } from "@ajrak/components";
import { AjrakPhoneField } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Props for the AjrakPhoneField binding. Value and change are owned by the form. */
export type AjrakFormPhoneFieldProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakPhoneFieldProps,
    "ref" | "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "error" | "helperText"
  > & { helperText?: ReactNode };

/**
 * React Hook Form binding for AjrakPhoneField. The form value is an E.164 string such as "+442071234567", or `""`; check it with `isE164` from `@ajrak/components`.
 */
export function AjrakFormPhoneField<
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
}: AjrakFormPhoneFieldProps<T, N, TOutput>) {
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
        <AjrakPhoneField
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
