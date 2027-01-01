import CardContent from "@mui/material/CardContent";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, within } from "storybook/test";
import { AjrakAlert } from "./AjrakAlert";
import { AjrakButton } from "./AjrakButton";
import { AjrakCard } from "./AjrakCard";
import { AjrakCheckbox } from "./AjrakCheckbox";
import { AjrakChip } from "./AjrakChip";
import { AjrakSwitch } from "./AjrakSwitch";
import { AjrakTabs } from "./AjrakTabs";
import { AjrakTextField } from "./AjrakTextField/AjrakTextField";

const TABS = [
  { value: "general", label: "General" },
  { value: "billing", label: "Billing" },
  { value: "members", label: "Members" },
];

/** A few components that show a theme's brand colors, font and surfaces together. */
function ThemePreview() {
  const [tab, setTab] = useState("general");
  return (
    <AjrakCard variant="outlined" sx={{ maxWidth: 560 }}>
      <CardContent sx={{ display: "grid", gap: 2 }}>
        <AjrakTabs aria-label="Workspace settings" tabs={TABS} value={tab} onChange={(_, v) => setTab(v)} />
        <AjrakTextField label="Workspace name" defaultValue="Acme" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <AjrakCheckbox label="Email me a weekly summary" defaultChecked />
          <AjrakSwitch label="Public profile" defaultChecked />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <AjrakChip label="Default" />
          <AjrakChip label="Primary" color="primary" />
          <AjrakChip label="Secondary" color="secondary" variant="outlined" />
        </div>
        <AjrakAlert subVariant="runningInProgressInfo" title="Import in progress">
          About 2 minutes left.
        </AjrakAlert>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <AjrakButton variant="contained">Save changes</AjrakButton>
          <AjrakButton variant="outlined">Cancel</AjrakButton>
          <AjrakButton variant="contained" color="secondary">
            Invite
          </AjrakButton>
          <AjrakButton variant="text">Learn more</AjrakButton>
        </div>
      </CardContent>
    </AjrakCard>
  );
}

const meta: Meta<typeof ThemePreview> = {
  title: "Foundations/Theme Builder",
  component: ThemePreview,
  tags: ["test"],
};

export default meta;

/**
 * The preview in the Theming page's theme builder. In Storybook, switch the brand and mode in
 * the toolbar to see the sample themes.
 */
export const Preview: StoryObj<typeof ThemePreview> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Save changes" })).toBeVisible();
    await expect(canvas.getByRole("textbox", { name: "Workspace name" })).toHaveValue("Acme");
  },
};
