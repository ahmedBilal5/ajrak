import {
  AjrakButton,
  AjrakConfirmProvider,
  AjrakSelect,
  AjrakSwitch,
  AjrakToastProvider,
  useConfirm,
  useToast,
} from "@ajrak/components";
import {
  AjrakForm,
  AjrakFormActions,
  AjrakFormRow,
  AjrakFormTextField,
  zodResolver,
} from "@ajrak/forms";
import { spacing } from "@ajrak/design-tokens";
import CreditCardIcon from "@ajrak/icons/CreditCard";
import NotificationsIcon from "@ajrak/icons/Notifications";
import PersonIcon from "@ajrak/icons/Person";
import SecurityIcon from "@ajrak/icons/Security";
import SettingsIcon from "@ajrak/icons/Settings";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { z } from "zod";
import { AjrakSettingsGroup, AjrakSettingsPage, AjrakSettingsRow } from "../src";

const meta = {
  title: "Patterns/Settings page",
  component: AjrakSettingsPage,
  tags: ["test"],
  // A whole page: the docs draw it at a desktop width.
  parameters: { layout: "padded", example: { width: "desktop" } },
  decorators: [
    (Story) => (
      <AjrakConfirmProvider>
        <AjrakToastProvider>
          <Story />
        </AjrakToastProvider>
      </AjrakConfirmProvider>
    ),
  ],
} satisfies Meta<typeof AjrakSettingsPage>;
export default meta;
type Story = StoryObj<typeof meta>;

const profileSchema = z.object({
  firstName: z.string().min(1, "Enter a first name."),
  lastName: z.string().min(1, "Enter a last name."),
  email: z.email("Enter an email address like name@example.com."),
  title: z.string(),
});
type Profile = z.infer<typeof profileSchema>;

function ProfileSettings() {
  const toast = useToast();
  const form = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: "Priya", lastName: "Patel", email: "priya@northwind.example.com", title: "Head of Operations" },
    mode: "onTouched",
  });
  return (
    <AjrakSettingsGroup title="Personal details" description="Shown to your team on comments and assignments.">
      <AjrakForm
        form={form}
        errorSummary={false}
        gap="xlsm"
        onSubmit={async (v) => {
          await new Promise((r) => setTimeout(r, 400));
          form.reset(v);
          toast({ title: "Profile saved" });
        }}
        sx={{ py: `${spacing.xlsm}px` }}
      >
        <AjrakFormRow>
          <AjrakFormTextField<Profile> name="firstName" label="First name" />
          <AjrakFormTextField<Profile> name="lastName" label="Last name" />
        </AjrakFormRow>
        <AjrakFormRow>
          <AjrakFormTextField<Profile> name="email" label="Email" type="email" />
          <AjrakFormTextField<Profile> name="title" label="Job title" helperText="Optional" />
        </AjrakFormRow>
        <AjrakFormActions disableUntilDirty onCancel={() => form.reset()} />
      </AjrakForm>
    </AjrakSettingsGroup>
  );
}

function NotificationSettings() {
  const [prefs, setPrefs] = useState({ mentions: true, assigned: true, weekly: false, product: false });
  const [digest, setDigest] = useState("daily");
  const toggle = (k: keyof typeof prefs) => setPrefs((p) => ({ ...p, [k]: !p[k] }));
  return (
    <>
      <AjrakSettingsGroup title="Email" description="Changes save as you make them.">
        <AjrakSettingsRow label="Mentions" description="Someone mentions you in a comment." htmlFor="n-mentions">
          <AjrakSwitch id="n-mentions" checked={prefs.mentions} onChange={() => toggle("mentions")} />
        </AjrakSettingsRow>
        <AjrakSettingsRow label="Assigned to you" description="A record is assigned to you or your team." htmlFor="n-assigned">
          <AjrakSwitch id="n-assigned" checked={prefs.assigned} onChange={() => toggle("assigned")} />
        </AjrakSettingsRow>
        <AjrakSettingsRow label="Weekly summary" description="Activity across your workspace, every Monday." htmlFor="n-weekly">
          <AjrakSwitch id="n-weekly" checked={prefs.weekly} onChange={() => toggle("weekly")} />
        </AjrakSettingsRow>
        <AjrakSettingsRow label="Product news" description="New features and tips. About once a month." htmlFor="n-product">
          <AjrakSwitch id="n-product" checked={prefs.product} onChange={() => toggle("product")} />
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
      <AjrakSettingsGroup title="In the app">
        <AjrakSettingsRow label="Notification digest" description="Bundle notifications instead of showing each one.">
          <AjrakSelect
            aria-label="Notification digest"
            value={digest}
            onChange={(e) => setDigest(String(e.target.value))}
            options={[
              { value: "off", label: "Show each one" },
              { value: "hourly", label: "Hourly" },
              { value: "daily", label: "Daily" },
            ]}
            sx={{ minWidth: 180 }}
          />
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
    </>
  );
}

function SecuritySettings() {
  const confirm = useConfirm();
  const toast = useToast();
  return (
    <>
      <AjrakSettingsGroup title="Sign-in">
        <AjrakSettingsRow label="Password" description="Last changed 3 months ago.">
          <AjrakButton variant="outlined">Change password</AjrakButton>
        </AjrakSettingsRow>
        <AjrakSettingsRow label="Two-step verification" description="A code from your phone each time you sign in.">
          <AjrakButton variant="contained">Turn on</AjrakButton>
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
      <AjrakSettingsGroup title="Danger zone" description="These can't be undone." danger>
        <AjrakSettingsRow label="Sign out everywhere" description="Ends every session except this one.">
          <AjrakButton
            variant="outlined"
            color="error"
            onClick={async () => {
              if (await confirm({ title: "Sign out of every other device?", confirmLabel: "Sign out", danger: true }))
                toast({ title: "Signed out of 3 other devices" });
            }}
          >
            Sign out everywhere
          </AjrakButton>
        </AjrakSettingsRow>
        <AjrakSettingsRow label="Delete account" description="Removes your account and personal data from Northwind.">
          <AjrakButton variant="contained" color="error">
            Delete account
          </AjrakButton>
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
    </>
  );
}

const sections = [
  { id: "profile", label: "Profile", icon: <PersonIcon />, description: "Your name and contact details.", content: <ProfileSettings /> },
  {
    id: "notifications",
    label: "Notifications",
    icon: <NotificationsIcon />,
    description: "Choose what you hear about, and how.",
    content: <NotificationSettings />,
  },
  { id: "security", label: "Security", icon: <SecurityIcon />, description: "Sign-in and sessions.", content: <SecuritySettings /> },
  {
    id: "billing",
    label: "Billing",
    icon: <CreditCardIcon />,
    description: "Plan, seats and invoices.",
    content: (
      <AjrakSettingsGroup title="Plan">
        <AjrakSettingsRow label="Growth · 48 seats" description="Renews on 1 January 2027 for $13,824.">
          <AjrakButton variant="outlined">Change plan</AjrakButton>
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
    ),
  },
  {
    id: "workspace",
    label: "Workspace",
    icon: <SettingsIcon />,
    content: (
      <AjrakSettingsGroup title="Region">
        <AjrakSettingsRow label="Data region" description="Where your data is stored. Contact support to move it." stacked>
          <span>European Union (Frankfurt)</span>
        </AjrakSettingsRow>
      </AjrakSettingsGroup>
    ),
  },
];

/** A section list on the left; each section's settings in groups of rows. */
export const Default: Story = {
  args: { title: "Settings", sections },
  render: () => <AjrakSettingsPage title="Settings" description="Manage your account and preferences." sections={sections} />,
};

/** Settings that save as you change them, grouped into cards. */
export const Notifications: Story = {
  render: () => <AjrakSettingsPage title="Settings" sections={sections} section="notifications" />,
  args: { title: "Settings", sections },
};

/** A danger zone group for actions that can't be undone. */
export const DangerZone: Story = {
  render: () => <AjrakSettingsPage title="Settings" sections={sections} section="security" />,
  args: { title: "Settings", sections },
};

/** Clicking a section shows it and moves focus to its heading; arrow keys move through the list. */
export const Navigation: Story = {
  args: { title: "Settings", sections },
  render: () => <AjrakSettingsPage title="Settings" sections={sections} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", { name: "Settings sections" });
    await userEvent.click(within(nav).getByRole("button", { name: "Notifications" }));
    await waitFor(() => expect(canvas.getByRole("heading", { level: 2, name: "Notifications" })).toHaveFocus());
    await expect(within(nav).getByRole("button", { name: "Notifications" })).toHaveAttribute("aria-current", "page");
    within(nav).getByRole("button", { name: "Notifications" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(within(nav).getByRole("button", { name: "Security" })).toHaveFocus();
  },
};

/** On phones the section list scrolls sideways above the content and rows stack. */
export const Mobile: Story = {
  args: { title: "Settings", sections },
  render: () => <AjrakSettingsPage title="Settings" sections={sections} section="notifications" />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
