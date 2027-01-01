import Add from "@ajrak/icons/Add";
import Refresh from "@ajrak/icons/Refresh";
import { AjrakSurface } from "@ajrak/primitives";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { AjrakButton } from "../AjrakButton/AjrakButton";
import { AjrakCard } from "../AjrakCard";
import { AjrakEmptyState } from ".";

const meta = {
  title: "Components/AjrakEmptyState",
  component: AjrakEmptyState,
  tags: ["test"],
  args: {
    title: "No invoices yet",
    description: "Invoices you create or import show up here.",
    variant: "empty",
    size: "md",
  },
  argTypes: {
    variant: { control: "radio", options: ["empty", "no-results", "error"] },
    size: { control: "radio", options: ["sm", "md"] },
    titleComponent: { control: "select", options: ["h1", "h2", "h3", "h4", "p"] },
    illustration: { control: false },
    actions: { control: false },
  },
} satisfies Meta<typeof AjrakEmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstRun: Story = {
  args: {
    actions: (
      <>
        <AjrakButton variant="contained" startIcon={<Add />}>
          New invoice
        </AjrakButton>
        <AjrakButton variant="outlined">Import CSV</AjrakButton>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 2, name: "No invoices yet" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "New invoice" })).toBeEnabled();
  },
};

export const NoResults: Story = {
  args: {
    variant: "no-results",
    title: "No invoices match “Northwind”",
    description: "Try a different name, or clear the filters to see every invoice.",
    actions: <AjrakButton variant="outlined">Clear filters</AjrakButton>,
  },
};

export const LoadError: Story = {
  args: {
    variant: "error",
    title: "Couldn't load invoices",
    description: "The server didn't respond. Your data is safe; try again in a moment.",
    actions: (
      <AjrakButton variant="outlined" startIcon={<Refresh />}>
        Try again
      </AjrakButton>
    ),
  },
};

/** `size="sm"` inside a card or panel. */
export const InACard: Story = {
  args: {
    size: "sm",
    titleComponent: "h3",
    title: "No activity this week",
    description: "Changes to this account will appear here.",
  },
  render: (args) => (
    <AjrakCard sx={{ maxWidth: 360 }}>
      <AjrakEmptyState {...args} />
    </AjrakCard>
  ),
};

export const CustomIllustration: Story = {
  args: {
    title: "Your team starts here",
    description: "Invite people to share records, comment and review changes together.",
    illustration: (
      <svg width="160" height="96" viewBox="0 0 160 96" role="presentation">
        <rect
          x="8"
          y="20"
          width="144"
          height="68"
          rx="12"
          fill="var(--mui-palette-action-hover)"
          stroke="var(--mui-palette-divider)"
        />
        <circle cx="56" cy="46" r="14" fill="var(--mui-palette-primary-main)" opacity="0.85" />
        <circle cx="80" cy="46" r="14" fill="var(--mui-palette-secondary-main)" opacity="0.85" />
        <circle cx="104" cy="46" r="14" fill="var(--mui-palette-text-disabled)" />
        <rect x="44" y="70" width="72" height="6" rx="3" fill="var(--mui-palette-divider)" />
      </svg>
    ),
    actions: <AjrakButton variant="contained">Invite people</AjrakButton>,
  },
};

export const NoImage: Story = {
  args: {
    illustration: null,
    size: "sm",
    title: "Nothing selected",
    description: "Pick a record on the left to see its details.",
  },
};

export const LongContent: Story = {
  args: {
    variant: "no-results",
    title:
      "No records match every filter: status is Overdue, owner is Priya Raman, region is EMEA and amount is over 10,000",
    description:
      "Filters narrow the list together, so each one you add removes more records. Remove a filter or two to widen the search, or save this view to check it again later.",
    actions: (
      <>
        <AjrakButton variant="outlined">Remove last filter</AjrakButton>
        <AjrakButton variant="text">Clear all</AjrakButton>
      </>
    ),
  },
};

export const OnSurface: Story = {
  render: (args) => (
    <AjrakSurface sx={{ maxWidth: 640 }}>
      <AjrakEmptyState {...args} />
    </AjrakSurface>
  ),
};
