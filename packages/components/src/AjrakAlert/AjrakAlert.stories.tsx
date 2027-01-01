import CheckCircleIcon from "@ajrak/icons/CheckCircle";
import RefreshIcon from "@ajrak/icons/Refresh";
import { Box, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";
import { AjrakButton } from "../AjrakButton";
import { AjrakAlert, type AjrakAlertProps } from ".";

const VARIANTS = ["standard", "standardAlt", "outlined", "filled"] as const;

const SUB_VARIANTS = [
  { name: "criticalUrgent", title: "Urgent" },
  { name: "cancelledExpire", title: "Cancelled" },
  { name: "warningFailed", title: "Warning" },
  { name: "runningInProgressInfo", title: "In-Progress" },
  { name: "completeSuccess", title: "Success" },
] as const;

const meta: Meta<AjrakAlertProps> = {
  title: "Components/AjrakAlert",
  component: AjrakAlert,
  tags: ["test"],
  argTypes: {
    variant: {
      control: "select",
      options: VARIANTS,
    },
    subVariant: {
      control: "select",
      options: SUB_VARIANTS.map((sub) => sub.name),
    },
  },
  args: {
    variant: "standard",
    subVariant: "runningInProgressInfo",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Alert / inline banner — pick a `variant` and a `subVariant`. Extends MUI Alert with an optional `title` prop, opt-in `collapsible` (Collapse animation) and `autoHideMs` (auto-close).",
      },
    },
  },
};
export default meta;
type Story = StoryObj<AjrakAlertProps>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ width: 500 }}>
      <AjrakAlert {...args}>This is an informational alert.</AjrakAlert>
    </Box>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // MUI Alert renders with role="alert" so screen readers announce it.
    await expect(canvas.getByRole("alert")).toHaveTextContent(/informational alert/i);
  },
};

export const SubVariants: Story = {
  name: "Sub-variants",
  render: () => (
    <Stack spacing={2} sx={{ width: 500 }}>
      <AjrakAlert subVariant="criticalUrgent">Connection to source failed.</AjrakAlert>
      <AjrakAlert subVariant="cancelledExpire">The scheduled run was cancelled.</AjrakAlert>
      <AjrakAlert subVariant="warningFailed">Schema drift detected.</AjrakAlert>
      <AjrakAlert subVariant="runningInProgressInfo">3 new records were merged.</AjrakAlert>
      <AjrakAlert subVariant="completeSuccess">Sync completed successfully.</AjrakAlert>
    </Stack>
  ),
};

export const Variants: Story = {
  name: "Variants × sub-variants",
  parameters: { layout: "padded" },
  render: () => (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(440px, 1fr))",
        gap: 3,
      }}
    >
      {VARIANTS.map((variant) => (
        <Stack key={variant} spacing={2}>
          {SUB_VARIANTS.map((sub) => (
            <AjrakAlert
              key={sub.name}
              variant={variant}
              subVariant={sub.name}
              title={sub.title}
              onClose={() => {}}
            >
              {`${variant} / ${sub.name}`}
            </AjrakAlert>
          ))}
        </Stack>
      ))}
    </Box>
  ),
  play: async ({ canvasElement }) => {
    // 4 variants × 5 sub-variants, each announced as an alert.
    await expect(within(canvasElement).getAllByRole("alert")).toHaveLength(20);
  },
};

export const WithTitle: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 500 }}>
      <AjrakAlert subVariant="completeSuccess" title="Import complete">
        1,204 records imported. 3 duplicates were skipped.
      </AjrakAlert>
      <AjrakAlert subVariant="warningFailed" title="Approaching quota">
        This workspace is at 87% of its storage quota.
      </AjrakAlert>
      <AjrakAlert subVariant="criticalUrgent" title="Sync failed">
        SFTP host <code>sftp.acme.com</code> refused the connection.
      </AjrakAlert>
    </Stack>
  ),
};

export const WithAction: Story = {
  name: "With action button",
  render: (args) => (
    <Box sx={{ width: 500 }}>
      <AjrakAlert
        {...args}
        subVariant="criticalUrgent"
        title="Sync failed"
        action={
          <AjrakButton color="inherit" size="small" startIcon={<RefreshIcon />}>
            Retry
          </AjrakButton>
        }
      >
        Connection to source refused. Try again or check the credentials.
      </AjrakAlert>
    </Box>
  ),
  args: { onClose: fn() },
  play: async ({ canvasElement, args }) => {
    // The action and the close button render side by side.
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: /retry/i })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /close/i }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
};

export const WithCloseButton: Story = {
  name: "Dismissible",
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <Box sx={{ width: 500 }}>
        {open ? (
          <AjrakAlert subVariant="runningInProgressInfo" onClose={() => setOpen(false)}>
            You can dismiss this banner.
          </AjrakAlert>
        ) : (
          <AjrakButton onClick={() => setOpen(true)}>Reopen</AjrakButton>
        )}
      </Box>
    );
  },
};

export const Collapsible: Story = {
  name: "Collapsible animation",
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <Box sx={{ width: 500 }}>
        <AjrakAlert
          collapsible
          open={open}
          subVariant="completeSuccess"
          onClose={() => setOpen(false)}
        >
          Collapses on close instead of disappearing instantly.
        </AjrakAlert>
        {!open && (
          <AjrakButton sx={{ mt: 2 }} onClick={() => setOpen(true)}>
            Reopen
          </AjrakButton>
        )}
      </Box>
    );
  },
};

export const AutoHide: Story = {
  name: "Auto-hide after 3s",
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <Box sx={{ width: 500 }}>
        <AjrakAlert
          collapsible
          open={open}
          subVariant="completeSuccess"
          autoHideMs={3000}
          onClose={() => setOpen(false)}
        >
          I will disappear in 3 seconds.
        </AjrakAlert>
        {!open && (
          <AjrakButton sx={{ mt: 2 }} onClick={() => setOpen(true)}>
            Reopen
          </AjrakButton>
        )}
      </Box>
    );
  },
};

export const CustomIcon: Story = {
  name: "Custom icon",
  render: () => (
    <Box sx={{ width: 500 }}>
      <AjrakAlert subVariant="completeSuccess" icon={<CheckCircleIcon />}>
        A one-off icon overrides the sub-variant default.
      </AjrakAlert>
    </Box>
  ),
};

export const NoIcon: Story = {
  name: "Suppress icon",
  render: () => (
    <Box sx={{ width: 500 }}>
      <AjrakAlert subVariant="runningInProgressInfo" icon={false}>
        Passing <code>{"icon={false}"}</code> hides the icon slot entirely.
      </AjrakAlert>
    </Box>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Box sx={{ width: 500 }}>
      <AjrakAlert subVariant="warningFailed" title="Multiple issues detected">
        <ul style={{ margin: "4px 0 0 16px", padding: 0 }}>
          <li>3 records failed validation</li>
          <li>1 field mapping is ambiguous</li>
          <li>2 duplicate keys were skipped</li>
        </ul>
      </AjrakAlert>
    </Box>
  ),
};
