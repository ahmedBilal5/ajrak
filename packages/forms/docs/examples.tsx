import { AjrakButton, AjrakTextField } from "@ajrak/components";
import { AjrakInline, AjrakStack, AjrakText } from "@ajrak/primitives";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import {
  AjrakFormAutocomplete,
  AjrakFormCheckbox,
  AjrakFormCheckboxGroup,
  AjrakFormDatePicker,
  AjrakFormDateRangePicker,
  AjrakFormDateTimePicker,
  AjrakFormField,
  AjrakFormRadio,
  AjrakFormRadioGroup,
  AjrakFormSection,
  AjrakFormSelect,
  AjrakFormSwitch,
  AjrakFormTextField,
  AjrakFormTimePicker,
  AjrakFormToggleButtonGroup,
  zodResolver,
} from "../src";

export const inputKinds = [
  "TextField",
  "Select",
  "Checkbox",
  "Switch",
  "Radio",
  "RadioGroup",
  "ToggleButtonGroup",
  "Autocomplete",
  "CheckboxGroup",
  "DatePicker",
  "TimePicker",
  "DateTimePicker",
  "DateRangePicker",
  "Field",
] as const;
export type InputKind = (typeof inputKinds)[number];
const options = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
];
const teams = [
  { id: "acme", name: "Acme" },
  { id: "northwind", name: "Northwind" },
];
const defaults = {
  text: "",
  selection: "",
  checked: false,
  switched: false,
  radio: "",
  radioGroup: "",
  toggle: null as string | null,
  team: null as (typeof teams)[number] | null,
  channels: [] as string[],
  date: null as Date | null,
  time: null as Date | null,
  dateTime: null as Date | null,
  range: { start: null as Date | null, end: null as Date | null },
  custom: "",
};
const sampleValues: typeof defaults = {
  text: "Northwind delivery",
  selection: "express",
  checked: true,
  switched: true,
  radio: "express",
  radioGroup: "express",
  toggle: "express",
  team: teams[1],
  channels: ["express"],
  date: new Date(2026, 10, 15, 9, 30),
  time: new Date(2026, 10, 15, 9, 30),
  dateTime: new Date(2026, 10, 15, 9, 30),
  range: { start: new Date(2026, 10, 15), end: new Date(2026, 10, 18) },
  custom: "Custom delivery",
};
const fieldNames = {
  TextField: "text",
  Select: "selection",
  Checkbox: "checked",
  Switch: "switched",
  Radio: "radio",
  RadioGroup: "radioGroup",
  ToggleButtonGroup: "toggle",
  Autocomplete: "team",
  CheckboxGroup: "channels",
  DatePicker: "date",
  TimePicker: "time",
  DateTimePicker: "dateTime",
  DateRangePicker: "range",
  Field: "custom",
} as const;

/** Standalone binding examples share data so their docs show the same value conventions. */
export function BindingExample({
  kind,
  disabled = false,
  error = false,
  long = false,
}: {
  kind: InputKind;
  disabled?: boolean;
  error?: boolean;
  long?: boolean;
}) {
  const form = useForm({ defaultValues: defaults });
  const [result, setResult] = useState("No submission yet");
  const label = long
    ? "Delivery preference for all future orders placed by the Northwind operations team"
    : "Delivery preference";
  const common = {
    control: form.control,
    disabled,
    helperText: long
      ? "Choose the delivery preference that best fits your team. This preference applies to future orders and can be changed at any time."
      : "You can change this later.",
  };
  useEffect(() => {
    if (error)
      form.setError(fieldNames[kind], { type: "server", message: "Please review this value." });
  }, [error, kind, form.setError]);
  let input: ReactNode;
  switch (kind) {
    case "TextField":
      input = <AjrakFormTextField {...common} name="text" label={label} />;
      break;
    case "Select":
      input = <AjrakFormSelect {...common} name="selection" label={label} options={options} />;
      break;
    case "Checkbox":
      input = (
        <AjrakFormCheckbox
          {...common}
          name="checked"
          label="Send order updates"
          slotProps={{ input: { title: "Consumer input slot" } }}
        />
      );
      break;
    case "Switch":
      input = (
        <AjrakFormSwitch
          {...common}
          name="switched"
          label="Enable notifications"
          slotProps={{ input: () => ({ title: "Consumer input slot" }) }}
        />
      );
      break;
    case "Radio":
      input = (
        <AjrakStack role="radiogroup" aria-label={label} gap="sm">
          <AjrakFormRadio {...common} name="radio" value="standard" label="Standard" />
          <AjrakFormRadio
            {...common}
            helperText={undefined}
            name="radio"
            value="express"
            label="Express"
          />
        </AjrakStack>
      );
      break;
    case "RadioGroup":
      input = <AjrakFormRadioGroup {...common} name="radioGroup" label={label} options={options} />;
      break;
    case "ToggleButtonGroup":
      input = (
        <AjrakFormToggleButtonGroup {...common} name="toggle" aria-label={label} items={options} />
      );
      break;
    case "Autocomplete":
      input = (
        <AjrakFormAutocomplete
          {...common}
          name="team"
          label="Team"
          options={teams}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(a, b) => a.id === b.id}
        />
      );
      break;
    case "CheckboxGroup":
      input = (
        <AjrakFormCheckboxGroup
          {...common}
          name="channels"
          label="Order channels"
          options={options}
        />
      );
      break;
    case "DatePicker":
      input = <AjrakFormDatePicker {...common} name="date" label="Delivery date" />;
      break;
    case "TimePicker":
      input = <AjrakFormTimePicker {...common} name="time" label="Delivery time" />;
      break;
    case "DateTimePicker":
      input = <AjrakFormDateTimePicker {...common} name="dateTime" label="Delivery appointment" />;
      break;
    case "DateRangePicker":
      input = (
        <AjrakFormDateRangePicker
          {...common}
          name="range"
          startLabel="Available from"
          endLabel="Available until"
        />
      );
      break;
    case "Field":
      input = (
        <AjrakFormField {...common} name="custom">
          {({ field, error, helperText }) => (
            <AjrakTextField
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={field.disabled}
              error={error}
              helperText={helperText}
              label="Custom input"
            />
          )}
        </AjrakFormField>
      );
      break;
  }
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => setResult(JSON.stringify(values[fieldNames[kind]])))}
    >
      <AjrakFormSection
        title="Delivery"
        description="Each binding keeps the form's value, touched state and validation message in sync."
        sx={{ maxWidth: "40rem" }}
      >
        {input}
        <AjrakInline gap="sm" sx={{ flexWrap: "wrap" }}>
          <AjrakButton type="submit" variant="contained">
            Save
          </AjrakButton>
          <AjrakButton
            type="button"
            variant="outlined"
            onClick={() => {
              form.reset();
              setResult("No submission yet");
            }}
          >
            Reset
          </AjrakButton>
          <AjrakButton
            type="button"
            variant="text"
            onClick={() => form.setValue(fieldNames[kind], sampleValues[fieldNames[kind]])}
          >
            Load sample
          </AjrakButton>
          <AjrakButton type="button" variant="text" onClick={() => form.setFocus(fieldNames[kind])}>
            Focus field
          </AjrakButton>
        </AjrakInline>
        <AjrakText
          role="status"
          sx={{
            fontFamily: "var(--ajrak-font-mono, monospace)",
            fontSize: "0.75rem",
            color: "text.secondary",
          }}
        >
          {result ?? "Omitted from submission"}
        </AjrakText>
      </AjrakFormSection>
    </form>
  );
}

const profileSchema = z.object({
  profile: z.object({
    name: z.string().min(1, "Enter your name."),
    email: z.email("Enter a valid email address."),
  }),
  delivery: z.string().min(1, "Choose a delivery method."),
  terms: z.boolean().refine((value) => value, "Accept the terms to continue."),
});
type Profile = z.infer<typeof profileSchema>;
const profileDefaults: Profile = { profile: { name: "", email: "" }, delivery: "", terms: false };

/** A realistic nested form, including schema errors, a server error and async submission. */
export function ProfileForm({
  disabled = false,
  serverError = false,
}: {
  disabled?: boolean;
  serverError?: boolean;
}) {
  const form = useForm<Profile>({
    defaultValues: profileDefaults,
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    disabled,
  });
  const [saved, setSaved] = useState(false);
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(async () => {
          setSaved(false);
          await new Promise((resolve) => setTimeout(resolve, 150));
          if (serverError) {
            form.setError(
              "profile.email",
              { type: "server", message: "This email is already in use." },
              { shouldFocus: true },
            );
            return;
          }
          setSaved(true);
        })}
      >
        <AjrakFormSection
          title="Delivery profile"
          description="Where Northwind sends order updates."
          sx={{ maxWidth: "36rem" }}
        >
          <AjrakFormTextField<Profile>
            fullWidth
            name="profile.name"
            label="Full name"
            autoComplete="name"
            helperText="Use the name on your orders."
          />
          <AjrakFormTextField<Profile>
            fullWidth
            name="profile.email"
            label="Email address"
            type="email"
            autoComplete="email"
            helperText="We will send delivery updates here."
          />
          <AjrakFormSelect<Profile> name="delivery" label="Delivery method" options={options} />
          <AjrakFormCheckbox<Profile> name="terms" label="I accept the delivery terms" />
          <AjrakInline gap="sm">
            <AjrakButton
              type="submit"
              variant="contained"
              loading={form.formState.isSubmitting}
              disabled={disabled}
            >
              Save profile
            </AjrakButton>
            <AjrakButton
              type="button"
              variant="outlined"
              onClick={() => {
                form.reset();
                setSaved(false);
              }}
            >
              Reset profile
            </AjrakButton>
          </AjrakInline>
          <AjrakText role="status">
            {saved
              ? "Profile saved"
              : form.formState.isSubmitting
                ? "Saving profile"
                : "Ready to save"}
          </AjrakText>
        </AjrakFormSection>
      </form>
    </FormProvider>
  );
}

const transformSchema = z.object({
  seats: z
    .string()
    .min(1, "Enter a seat count.")
    .regex(/^\d+$/, "Use a whole number.")
    .transform(Number)
    .pipe(z.number().min(1, "Choose at least one seat.")),
});
/** Distinct schema input and output types remain inferred through control. */
export function TransformedForm() {
  const form = useForm<z.input<typeof transformSchema>, unknown, z.output<typeof transformSchema>>({
    defaultValues: { seats: "" },
    resolver: zodResolver(transformSchema),
  });
  const [result, setResult] = useState("No submission yet");
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((value) =>
        setResult(`${value.seats} seats (${typeof value.seats})`),
      )}
    >
      <AjrakStack gap="md">
        <AjrakFormTextField
          control={form.control}
          name="seats"
          label="Seats"
          inputMode="numeric"
          helperText="Stored as text while editing; submitted as a number."
        />
        <AjrakButton type="submit" variant="contained">
          Save seats
        </AjrakButton>
        <AjrakText role="status">{result}</AjrakText>
      </AjrakStack>
    </form>
  );
}

/** Multiple and free-solo modes retain their option/value types. */
export function MultipleSelections() {
  const form = useForm({
    defaultValues: { teams: [] as typeof teams, tags: [] as string[], channels: [] as string[] },
  });
  const [result, setResult] = useState("No submission yet");
  return (
    <form noValidate onSubmit={form.handleSubmit((value) => setResult(JSON.stringify(value)))}>
      <AjrakStack gap="lg">
        <AjrakFormAutocomplete
          control={form.control}
          name="teams"
          label="Teams"
          multiple
          options={teams}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(a, b) => a.id === b.id}
        />
        <AjrakFormAutocomplete
          control={form.control}
          name="tags"
          label="Tags"
          multiple
          freeSolo
          options={["Priority", "Recurring"]}
        />
        <AjrakFormToggleButtonGroup
          control={form.control}
          name="channels"
          aria-label="Delivery channels"
          exclusive={false}
          items={options}
        />
        <AjrakButton type="submit" variant="contained">
          Save selections
        </AjrakButton>
        <AjrakText role="status">{result}</AjrakText>
      </AjrakStack>
    </form>
  );
}

/** Field-array operations preserve values and registration when rows move. */
export function RepeatedFields() {
  const form = useForm({ defaultValues: { members: [{ name: "" }] } });
  const { fields, append, move, remove } = useFieldArray({
    control: form.control,
    name: "members",
  });
  const [result, setResult] = useState("No submission yet");
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => setResult(JSON.stringify(values.members)))}
    >
      <AjrakStack gap="md">
        {fields.map((member, index) => (
          <AjrakInline key={member.id} gap="sm">
            <AjrakFormTextField
              control={form.control}
              name={`members.${index}.name`}
              label={`Member ${index + 1}`}
              rules={{ required: "Enter a member name." }}
            />
            <AjrakButton
              type="button"
              variant="outlined"
              aria-label={`Remove member ${index + 1}`}
              onClick={() => remove(index)}
            >
              Remove
            </AjrakButton>
          </AjrakInline>
        ))}
        <AjrakInline gap="sm">
          <AjrakButton type="button" variant="outlined" onClick={() => append({ name: "" })}>
            Add member
          </AjrakButton>
          <AjrakButton
            type="button"
            variant="outlined"
            disabled={fields.length < 2}
            onClick={() => move(0, 1)}
          >
            Swap members
          </AjrakButton>
          <AjrakButton type="submit" variant="contained">
            Save members
          </AjrakButton>
        </AjrakInline>
        <AjrakText role="status">{result}</AjrakText>
      </AjrakStack>
    </form>
  );
}

const rangeSchema = z.object({
  availability: z.object({
    start: z
      .date()
      .nullable()
      .refine((value) => value !== null, "Choose a start date."),
    end: z
      .date()
      .nullable()
      .refine((value) => value !== null, "Choose an end date."),
  }),
});
/** Composite bindings surface nested schema messages as well as range-wide messages. */
export function RangeValidationForm() {
  const form = useForm<z.input<typeof rangeSchema>, unknown, z.output<typeof rangeSchema>>({
    defaultValues: { availability: { start: null, end: null } },
    resolver: zodResolver(rangeSchema),
  });
  return (
    <form noValidate onSubmit={form.handleSubmit(() => undefined)}>
      <AjrakStack gap="md">
        <AjrakFormDateRangePicker
          control={form.control}
          name="availability"
          startLabel="Available from"
          endLabel="Available until"
          helperText="Choose an availability window."
        />
        <AjrakButton type="submit" variant="contained">
          Validate range
        </AjrakButton>
        <AjrakButton
          type="button"
          variant="outlined"
          onClick={() =>
            form.setError("availability.start", {
              type: "server",
              message: "Start date is unavailable.",
            })
          }
        >
          Set endpoint error
        </AjrakButton>
      </AjrakStack>
    </form>
  );
}
