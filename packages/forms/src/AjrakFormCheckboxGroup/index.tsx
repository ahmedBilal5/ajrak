import type { AjrakCheckboxGroupProps } from "@ajrak/components";
import { AjrakCheckbox, AjrakCheckboxGroup } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";
import { setMembership } from "../internal/selection";

/** One option in a bound checkbox group. */
export interface AjrakFormCheckboxOption {
  /** String stored in the selected-values array. */
  value: string;
  /** Visible checkbox label. */
  label: ReactNode;
  /** Disable this option while keeping its current value. */
  disabled?: boolean;
}

/** A string-array checkbox field with data-driven options. */
export type AjrakFormCheckboxGroupProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<AjrakCheckboxGroupProps, "ref" | "children" | "error" | "onChange" | "defaultValue"> & {
    options: AjrakFormCheckboxOption[];
  };

/** Bind a set of checkboxes to one array field. */
export function AjrakFormCheckboxGroup<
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
  options,
  ...props
}: AjrakFormCheckboxGroupProps<T, N, TOutput>) {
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
      {({ field, error, helperText }) => {
        const values: unknown[] = Array.isArray(field.value) ? field.value : [];
        return (
          <AjrakCheckboxGroup
            {...props}
            disabled={field.disabled}
            error={error}
            helperText={helperText}
          >
            {options.map((option) => (
              <AjrakCheckbox
                key={option.value}
                name={field.name}
                label={option.label}
                disabled={field.disabled || option.disabled}
                checked={values.includes(option.value)}
                onChange={(_, checked) =>
                  field.onChange(setMembership(values, option.value, checked))
                }
              />
            ))}
          </AjrakCheckboxGroup>
        );
      }}
    </AjrakFormField>
  );
}
