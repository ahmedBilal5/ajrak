import type { AjrakOtpFieldProps } from "@ajrak/components";
import { AjrakOtpField } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Props for the AjrakOtpField binding. Value and change are owned by the form. */
export type AjrakFormOtpFieldProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<AjrakOtpFieldProps, "name" | "value" | "onChange" | "onBlur" | "error" | "helperText"> & {
    helperText?: ReactNode;
  };

/**
 * React Hook Form binding for AjrakOtpField. The form value is the code typed so far, as a string. Validate its length in your schema.
 */
export function AjrakFormOtpField<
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
}: AjrakFormOtpFieldProps<T, N, TOutput>) {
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
        <AjrakOtpField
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
