import { useTheme } from "@mui/material/styles";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { AjrakGrid, AjrakShow, AjrakStack, AjrakSurface, AjrakText } from "../src";
import { BP_ORDER } from "../src/visibility";

/** The breakpoint the layout is at, from the theme. Only the label for the current range shows. */
function CurrentBreakpoint() {
  const { values } = useTheme().breakpoints;
  return (
    <>
      {BP_ORDER.map((bp, i) => {
        const next = BP_ORDER[i + 1];
        return (
          <AjrakShow key={bp} above={bp} below={next} data-breakpoint={bp}>
            <AjrakText textVariant="uiMd">
              Breakpoint <strong>{bp}</strong>: {values[bp]}px
              {next ? ` to ${values[next] - 1}px` : " and up"}
            </AjrakText>
          </AjrakShow>
        );
      })}
    </>
  );
}

const STATS = [
  ["Revenue", "$48,210"],
  ["Orders", "1,284"],
  ["Customers", "932"],
  ["Refunds", "14"],
  ["Average order", "$37.55"],
  ["Open tickets", "6"],
] as const;

const NAV = ["Overview", "Orders", "Customers", "Reports", "Settings"];

/**
 * A page that changes at every breakpoint: one column of stats on phones, two from `sm`, a side
 * navigation from `md`, three columns from `lg`, four from `xl` and six from `2xl`.
 */
function ResponsivePage() {
  return (
    <AjrakStack gap="lg">
      <AjrakStack gap="xs">
        <AjrakText textVariant="headingMd" component="h2">
          Acme analytics
        </AjrakText>
        <CurrentBreakpoint />
      </AjrakStack>
      <AjrakGrid columns={{ xs: "1fr", md: "11rem 1fr" }} gap="lg">
        <AjrakShow above="md">
          <AjrakStack component="nav" aria-label="Sections" gap="xs">
            {NAV.map((item) => (
              <AjrakText key={item} textVariant="uiMd">
                {item}
              </AjrakText>
            ))}
          </AjrakStack>
        </AjrakShow>
        <AjrakGrid
          columns={{
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
            xl: "repeat(4, 1fr)",
            "2xl": "repeat(6, 1fr)",
          }}
          gap={{ xs: "sm", md: "md" }}
        >
          {STATS.map(([label, value]) => (
            <AjrakSurface key={label} variant="outlined" sx={{ p: 2 }}>
              <AjrakText textVariant="uiSm" color="text.secondary">
                {label}
              </AjrakText>
              <AjrakText textVariant="headingSm">{value}</AjrakText>
            </AjrakSurface>
          ))}
        </AjrakGrid>
      </AjrakGrid>
    </AjrakStack>
  );
}

const meta: Meta<typeof ResponsivePage> = {
  title: "Foundations/Responsive Design",
  component: ResponsivePage,
  tags: ["test"],
};

export default meta;

/**
 * Resize the window (or use Storybook's viewport menu) to see the layout change at each
 * breakpoint. The docs page shows it in a frame you can resize.
 */
export const Reflow: StoryObj<typeof ResponsivePage> = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Acme analytics" })).toBeVisible();
    // Exactly one breakpoint label is shown, whatever the width.
    const shown = [...canvasElement.querySelectorAll<HTMLElement>("[data-breakpoint]")].filter(
      (el) => getComputedStyle(el).display !== "none",
    );
    await expect(shown).toHaveLength(1);
  },
};
