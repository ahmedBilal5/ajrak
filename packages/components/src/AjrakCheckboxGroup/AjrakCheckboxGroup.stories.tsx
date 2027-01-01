import { Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { spacing } from "@ajrak/design-tokens";
import { AjrakFlex } from "@ajrak/primitives";
import { useMemo, useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { AjrakCheckbox } from "../AjrakCheckbox";
import { AjrakCheckboxGroup } from ".";

const meta = {
  title: "Components/AjrakCheckboxGroup",
  component: AjrakCheckboxGroup,
  tags: ["test"],
  parameters: {
    docs: {
      description: {
        component:
          "A labelled group of checkboxes that answer one question. It renders MUI's " +
          "`FormControl` + `FormLabel` + `FormGroup` so screen readers announce the group label.\n\n" +
          "**Compound API:** children are `<AjrakCheckbox>` instances. The group does not own " +
          "the values — it provides layout (`row`), an accessible label, helper text, and error " +
          'state wiring via `useId()`. Consumers who want "select all" or "N of M selected" ' +
          "compose it themselves (see the `SelectAllPattern` story). Those patterns are product-" +
          "specific and don't belong in a base component.",
      },
    },
  },
  argTypes: {
    row: { control: "boolean" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    helperText: { control: "text" },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// ─── Basics ─────────────────────────────────────────────────────────────────

export const Default: Story = {
  render: () => {
    const [values, setValues] = useState({ email: false, sms: true, push: false });
    return (
      <AjrakCheckboxGroup label="Notification channels">
        <AjrakCheckbox
          label="Email"
          checked={values.email}
          onCheckedChange={(v) => setValues({ ...values, email: v })}
        />
        <AjrakCheckbox
          label="SMS"
          checked={values.sms}
          onCheckedChange={(v) => setValues({ ...values, sms: v })}
        />
        <AjrakCheckbox
          label="Push"
          checked={values.push}
          onCheckedChange={(v) => setValues({ ...values, push: v })}
        />
      </AjrakCheckboxGroup>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("group", { name: "Notification channels" })).toBeInTheDocument();
    const email = canvas.getByRole("checkbox", { name: /email/i });
    // Initial state: only SMS is checked.
    await expect(email).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: /sms/i })).toBeChecked();
    // Click through the group's internal state.
    await userEvent.click(email);
    await expect(email).toBeChecked();
  },
};

export const Horizontal: Story = {
  name: "Horizontal (row)",
  parameters: {
    docs: {
      description: {
        story:
          "`row` lays checkboxes horizontally. Useful for compact filters or short option lists.",
      },
    },
  },
  render: () => (
    <AjrakCheckboxGroup label="Filters" row helperText="Choose one or more">
      <AjrakCheckbox label="Open" defaultChecked />
      <AjrakCheckbox label="In Progress" />
      <AjrakCheckbox label="Done" defaultChecked />
      <AjrakCheckbox label="Archived" />
    </AjrakCheckboxGroup>
  ),
};

export const HelperText: Story = {
  name: "Helper text",
  render: () => (
    <AjrakCheckboxGroup label="Preferences" helperText="You can change these later">
      <AjrakCheckbox label="Dark mode" defaultChecked />
      <AjrakCheckbox label="Reduced motion" />
      <AjrakCheckbox label="Compact layout" />
    </AjrakCheckboxGroup>
  ),
};

export const ErrorState: Story = {
  name: "Error state",
  parameters: {
    docs: {
      description: {
        story:
          "When `error` is set, the group label and helper text render in the theme's error " +
          "color. Consumer decides the validation rule; the component only visualizes the state.",
      },
    },
  },
  render: () => (
    <AjrakCheckboxGroup label="Required agreements" error helperText="You must accept both to continue">
      <AjrakCheckbox label="Terms of service" />
      <AjrakCheckbox label="Privacy policy" />
    </AjrakCheckboxGroup>
  ),
};

// ─── Advanced patterns ──────────────────────────────────────────────────────

export const SelectAllPattern: Story = {
  name: "Select-all pattern (indeterminate)",
  parameters: {
    docs: {
      description: {
        story:
          'A "select all" parent built with `indeterminate` on `<AjrakCheckbox>`. It shows a ' +
          "dash when only some children are checked.",
      },
    },
  },
  render: () => {
    const options = ["Products", "Categories", "Attributes", "Media"];
    const [selected, setSelected] = useState<string[]>(["Products"]);
    const allChecked = selected.length === options.length;
    const someChecked = selected.length > 0 && !allChecked;

    const toggleAll = (checked: boolean) => setSelected(checked ? options : []);
    const toggleOne = (opt: string, checked: boolean) =>
      setSelected(checked ? [...selected, opt] : selected.filter((s) => s !== opt));

    const summary = useMemo(
      () => `${selected.length} of ${options.length} selected`,
      [selected, options.length],
    );

    return (
      <AjrakCheckboxGroup label="Sync scope" helperText={summary}>
        <AjrakCheckbox
          label="Select all"
          checked={allChecked}
          indeterminate={someChecked}
          onCheckedChange={toggleAll}
        />
        <AjrakFlex direction="column" sx={{ pl: `${spacing.lg}px` }}>
          {options.map((opt) => (
            <AjrakCheckbox
              key={opt}
              label={opt}
              checked={selected.includes(opt)}
              onCheckedChange={(v) => toggleOne(opt, v)}
            />
          ))}
        </AjrakFlex>
      </AjrakCheckboxGroup>
    );
  },
};

export const DisabledGroup: Story = {
  name: "Disabled group",
  parameters: {
    docs: {
      description: {
        story:
          "`disabled` on the group propagates to every checkbox via MUI's FormControl context.",
      },
    },
  },
  render: () => (
    <AjrakCheckboxGroup label="Locked settings" disabled helperText="Contact an admin to change these">
      <AjrakCheckbox label="Auto-backup" defaultChecked />
      <AjrakCheckbox label="Encryption at rest" defaultChecked />
      <AjrakCheckbox label="Audit logging" defaultChecked />
    </AjrakCheckboxGroup>
  ),
};

// ─── Kitchen sink ───────────────────────────────────────────────────────────

export const KitchenSink: Story = {
  render: () => {
    const [values, setValues] = useState({
      channels: { email: true, sms: false, push: true },
      prefs: { dark: true, motion: false, compact: false },
    });

    return (
      <Stack spacing={4}>
        <Stack spacing={1}>
          <Typography variant="overline">Vertical group</Typography>
          <AjrakCheckboxGroup label="Notification channels" helperText="Choose one or more">
            <AjrakCheckbox
              label="Email"
              checked={values.channels.email}
              onCheckedChange={(v) =>
                setValues({ ...values, channels: { ...values.channels, email: v } })
              }
            />
            <AjrakCheckbox
              label="SMS"
              checked={values.channels.sms}
              onCheckedChange={(v) =>
                setValues({ ...values, channels: { ...values.channels, sms: v } })
              }
            />
            <AjrakCheckbox
              label="Push"
              checked={values.channels.push}
              onCheckedChange={(v) =>
                setValues({ ...values, channels: { ...values.channels, push: v } })
              }
            />
          </AjrakCheckboxGroup>
        </Stack>

        <Stack spacing={1}>
          <Typography variant="overline">Horizontal group</Typography>
          <AjrakCheckboxGroup label="Preferences" row>
            <AjrakCheckbox
              label="Dark mode"
              checked={values.prefs.dark}
              onCheckedChange={(v) => setValues({ ...values, prefs: { ...values.prefs, dark: v } })}
            />
            <AjrakCheckbox
              label="Reduced motion"
              checked={values.prefs.motion}
              onCheckedChange={(v) =>
                setValues({ ...values, prefs: { ...values.prefs, motion: v } })
              }
            />
            <AjrakCheckbox
              label="Compact"
              checked={values.prefs.compact}
              onCheckedChange={(v) =>
                setValues({ ...values, prefs: { ...values.prefs, compact: v } })
              }
            />
          </AjrakCheckboxGroup>
        </Stack>

        <Stack spacing={1}>
          <Typography variant="overline">Error state</Typography>
          <AjrakCheckboxGroup label="Required agreements" error helperText="You must accept both">
            <AjrakCheckbox label="Terms of service" />
            <AjrakCheckbox label="Privacy policy" />
          </AjrakCheckboxGroup>
        </Stack>
      </Stack>
    );
  },
};
