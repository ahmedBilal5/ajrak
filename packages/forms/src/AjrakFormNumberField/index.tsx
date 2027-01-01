import type { AjrakNumberFieldProps } from "@ajrak/components";
import { AjrakNumberField } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Props for the AjrakNumberField binding. Value and change are owned by the form. */
export type AjrakFormNumberFieldProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakNumberFieldProps,
    "ref" | "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "error" | "helperText"
  > & { helperText?: ReactNode };

/**
 * React Hook Form binding for AjrakNumberField. The form value is a `number`, or `null` when empty; check required numbers with `z.number({ error: "…" })` on a nullable input.
 */
export function AjrakFormNumberField<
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
}: AjrakFormNumberFieldProps<T, N, TOutput>) {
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
        <AjrakNumberField
          {...props}
          value={field.value ?? null}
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
