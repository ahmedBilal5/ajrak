import { AjrakText } from "@ajrak/primitives";
import { createAjrakTheme } from "@ajrak/theme";
import CardContent from "@mui/material/CardContent";
import { ThemeProvider } from "@mui/material/styles";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { AjrakAlert } from "./AjrakAlert";
import { AjrakAvatar } from "./AjrakAvatar";
import { AjrakButton } from "./AjrakButton";
import { AjrakCard } from "./AjrakCard";
import { AjrakCardHeader } from "./AjrakCard/AjrakCardHeader";
import { AjrakCardRows } from "./AjrakCard/AjrakCardRows";
import { AjrakCheckbox } from "./AjrakCheckbox";
import { AjrakListItemSimple } from "./AjrakListItemSimple";
import { AjrakStepper } from "./AjrakStepper";
import { AjrakTabs } from "./AjrakTabs";

const FONT = "Georgia, 'Times New Roman', serif";
const georgia = createAjrakTheme({ typography: { fontFamily: FONT } });

/** Components drawn with a theme whose `typography.fontFamily` is Georgia. */
function CustomFont() {
  return (
    <ThemeProvider theme={georgia}>
      <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
        <AjrakText textVariant="headingSm">Billing</AjrakText>
        <AjrakText textVariant="bodyMd">Manage plans and invoices.</AjrakText>
        <AjrakCard variant="outlined">
          <AjrakCardHeader title="Plan" subheader="Renews on May 1" />
          <CardContent>
            <AjrakCardRows
              rows={[
                { label: "Seats", value: "12" },
                { label: "Total", value: "$240", emphasized: true },
              ]}
            />
          </CardContent>
        </AjrakCard>
        <AjrakListItemSimple items={[{ id: "profile", label: "Profile" }]} />
        <AjrakTabs
          aria-label="Account"
          tabs={[
            { value: "plan", label: "Plan tab" },
            { value: "usage", label: "Usage tab" },
          ]}
          value="plan"
          onChange={() => {}}
        />
        <AjrakAlert subVariant="completeSuccess" title="Payment received">
          Thanks for your order.
        </AjrakAlert>
        <AjrakCheckbox label="Send receipts" />
        <AjrakStepper activeStep={0} steps={[{ label: "Details" }, { label: "Payment" }]} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <AjrakAvatar name="Ada Lovelace" />
          <AjrakButton variant="contained">Upgrade</AjrakButton>
        </div>
      </div>
    </ThemeProvider>
  );
}

const meta: Meta<typeof CustomFont> = {
  title: "Foundations/Custom Font",
  component: CustomFont,
  tags: ["test"],
};

export default meta;

const fontOf = (el: Element) => getComputedStyle(el).fontFamily;

/** Every piece of text uses the theme's font, including Ajrak's own text styles. */
export const Georgia: StoryObj<typeof CustomFont> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const text of ["Billing", "Manage plans and invoices.", "Plan", "Renews on May 1", "Seats", "$240", "Profile", "Payment received", "Thanks for your order.", "Send receipts", "Details"]) {
      await expect(fontOf(canvas.getByText(text)), text).toContain("Georgia");
    }
    await expect(fontOf(canvas.getByRole("button", { name: "Upgrade" }))).toContain("Georgia");
    await expect(fontOf(canvas.getByRole("tab", { name: "Plan tab" }))).toContain("Georgia");
    await expect(fontOf(canvas.getByText("AL"))).toContain("Georgia");
  },
};
