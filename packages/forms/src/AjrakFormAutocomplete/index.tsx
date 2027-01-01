import type { AjrakAutocompleteProps } from "@ajrak/components";
import { AjrakAutocomplete } from "@ajrak/components";
import type { FieldPath, FieldValues } from "react-hook-form";
import type { AjrakFieldProps } from "../AjrakFormField";
import { AjrakFormField } from "../AjrakFormField";

/** Generic autocomplete binding, preserving object options, multiple selection and free solo. */
export type AjrakFormAutocompleteProps<
  T extends FieldValues,
  Option,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
  N extends FieldPath<T> = FieldPath<T>,
  TOutput extends FieldValues = T,
> = AjrakFieldProps<T, N, TOutput> &
  Omit<
    AjrakAutocompleteProps<Option, Multiple, DisableClearable, FreeSolo>,
    "ref" | "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "error"
  >;

/** Bind an autocomplete without erasing MUI's option and selection generics. */
export function AjrakFormAutocomplete<
  T extends FieldValues,
  Option,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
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
}: AjrakFormAutocompleteProps<T, Option, Multiple, DisableClearable, FreeSolo, N, TOutput>) {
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
        <AjrakAutocomplete
          {...props}
          value={field.value}
          onChange={(_, value) => field.onChange(value)}
          disabled={field.disabled}
          error={error}
          helperText={helperText}
        />
      )}
    </AjrakFormField>
  );
}
