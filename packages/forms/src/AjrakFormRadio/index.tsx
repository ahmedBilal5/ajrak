import type { AjrakRadioProps } from "@ajrak/components";
import { AjrakRadio } from "@ajrak/components";
import type { ReactNode } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";
import { FieldFeedback } from "../internal/FieldFeedback";

/** Bind a standalone radio option to a string field shared by its siblings. */
export type AjrakFormRadioProps<
  T extends FieldValues,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakRadioProps,
    | "ref"
    | "name"
    | "value"
    | "defaultValue"
    | "checked"
    | "defaultChecked"
    | "onChange"
    | "onCheckedChange"
    | "onBlur"
  > & { value: string; helperText?: ReactNode };

/** Controlled radio option. Prefer AjrakFormRadioGroup for labelled groups. */
export function AjrakFormRadio<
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
}: AjrakFormRadioProps<T, N, TOutput>) {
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
          <AjrakRadio
            {...props}
            name={name}
            checked={field.value === props.value}
            onChange={() => field.onChange(props.value)}
            disabled={field.disabled}
            slotProps={{
              ...props.slotProps,
              input: (ownerState) => {
                const input =
                  typeof props.slotProps?.input === "function"
                    ? props.slotProps.input(ownerState)
                    : props.slotProps?.input;
                return {
                  ...input,
                  "aria-invalid": error,
                  "aria-describedby":
                    [input?.["aria-describedby"], describedBy].filter(Boolean).join(" ") ||
                    undefined,
                };
              },
            }}
          />
        </FieldFeedback>
      )}
    </AjrakFormField>
  );
}
