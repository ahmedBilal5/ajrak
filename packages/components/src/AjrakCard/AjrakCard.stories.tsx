import {
  Box,
  CardActions,
  CardContent,
  CardMedia,
  Divider,
  IconButton,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { dark, field, spacing, text } from "@ajrak/design-tokens";
import AddIcon from "@ajrak/icons/Add";
import AppsOutlinedIcon from "@ajrak/icons/AppsOutlined";
import DescriptionOutlinedIcon from "@ajrak/icons/DescriptionOutlined";
import DragIndicatorIcon from "@ajrak/icons/DragIndicator";
import HubOutlinedIcon from "@ajrak/icons/HubOutlined";
import LockOutlinedIcon from "@ajrak/icons/LockOutlined";
import ManageAccountsOutlinedIcon from "@ajrak/icons/ManageAccountsOutlined";
import MoreVertIcon from "@ajrak/icons/MoreVert";
import MultipleStopIcon from "@ajrak/icons/MultipleStop";
import PublicOutlinedIcon from "@ajrak/icons/PublicOutlined";
import SellOutlinedIcon from "@ajrak/icons/SellOutlined";
import ShareOutlinedIcon from "@ajrak/icons/ShareOutlined";
import { AjrakFlex, AjrakText } from "@ajrak/primitives";
import { useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";
import { AjrakAvatar } from "../AjrakAvatar";
import { AjrakButton } from "../AjrakButton";
import { AjrakChip } from "../AjrakChip";
import { AjrakCard, type AjrakCardProps, type AjrakCardTint } from ".";
import { AjrakCardHeader } from "./AjrakCardHeader";
import { AjrakCardRows } from "./AjrakCardRows";

const meta: Meta<AjrakCardProps> = {
  title: "Components/AjrakCard",
  component: AjrakCard,
  tags: ["test"],
  argTypes: {
    raised: { control: "boolean" },
    elevation: { control: "number" },
    interactive: { control: "boolean" },
    selected: { control: "boolean" },
    tint: { control: "inline-radio", options: [undefined, "neutral", "blue", "teal", "lime"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Card container: a thin wrapper over MUI Card with an 8px radius, no border and a soft shadow. Compose with AjrakCardHeader, AjrakCardRows, CardContent, CardActions and CardMedia.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<AjrakCardProps>;

/** Footer bar shared by the "app alt" and tag cards: 8px top / bottom, 16px sides. */
function CardFooter({ children }: { children: React.ReactNode }) {
  return (
    <CardActions sx={{ minHeight: 32, flexWrap: "wrap", px: `${spacing.lg}px` }}>
      {children}
    </CardActions>
  );
}

export const Default: Story = {
  render: (args) => (
    <AjrakCard {...args} sx={{ width: 320 }}>
      <CardContent>
        <AjrakText textVariant="headingSmAlt" gutterBottom>
          Card title
        </AjrakText>
        <AjrakText textVariant="bodyMd" color="var(--mui-palette-text-secondary)">
          Basic card. Consumers compose the internal structure using MUI primitives.
        </AjrakText>
      </CardContent>
    </AjrakCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Card title")).toBeInTheDocument();
  },
};

export const AppCard: Story = {
  name: "App card",
  parameters: {
    docs: {
      description: {
        story:
          "Icon, title and description in a `AjrakCardHeader`. Hover the card to see the lifted shadow and fill; press it to see the pressed fill.",
      },
    },
  },
  render: () => (
    <AjrakCard onClick={fn()} sx={{ width: 320 }}>
      <AjrakCardHeader
        avatar={<AppsOutlinedIcon />}
        title="Access Studio"
        subheader="Manage member access and profiles"
      />
    </AjrakCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button", { name: /access studio/i });
    await expect(card).toHaveAttribute("tabindex", "0");
  },
};

export const AppCardWithFooter: Story = {
  name: "App card with footer",
  parameters: {
    docs: {
      description: {
        story:
          "The same header as the app card plus a `CardActions` footer: icons, a divider and small labels.",
      },
    },
  },
  render: () => (
    <AjrakCard onClick={fn()} sx={{ width: 320 }}>
      <AjrakCardHeader
        avatar={<AppsOutlinedIcon />}
        title="Access Studio"
        subheader="Manage member access and profiles"
      />
      <CardFooter>
        <LockOutlinedIcon sx={{ fontSize: 16 }} titleAccess="Private" />
        <ShareOutlinedIcon sx={{ fontSize: 16 }} titleAccess="Shared" />
        <PublicOutlinedIcon sx={{ fontSize: 16 }} titleAccess="Public" />
        <Divider orientation="vertical" flexItem />
        <AjrakText size="xs" color="var(--mui-palette-text-secondary)">
          Metadata
        </AjrakText>
        <AjrakText size="xs" color="var(--mui-palette-text-secondary)">
          Tag
        </AjrakText>
      </CardFooter>
    </AjrakCard>
  ),
};

export const TagCard: Story = {
  name: "Tag card",
  parameters: {
    docs: {
      description: {
        story:
          "Tag card: the header action holds a count chip; the footer holds removable tag chips and an add button.",
      },
    },
  },
  render: () => (
    <AjrakCard sx={{ width: 320 }}>
      <AjrakCardHeader
        avatar={<SellOutlinedIcon />}
        title="Customer tags"
        subheader="Group customers by tag"
        action={<AjrakChip label="3" size="small" />}
      />
      <CardFooter>
        <AjrakChip label="Finance" size="small" onDelete={fn()} />
        <AjrakChip label="Priority" size="small" onDelete={fn()} />
        <AjrakButton size="small" variant="text" startIcon={<AddIcon />}>
          Add Tag
        </AjrakButton>
      </CardFooter>
    </AjrakCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Customer tags")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /add tag/i })).toBeInTheDocument();
  },
};

export const MetricCard: Story = {
  name: "Metric card",
  parameters: {
    docs: {
      description: {
        story:
          "A large header with a `Today` chip, then `AjrakCardRows`. The `emphasized` row is the bold total.",
      },
    },
  },
  render: () => (
    <AjrakCard sx={{ width: 320 }}>
      <AjrakCardHeader
        size="large"
        title="Jobs"
        action={<AjrakChip label="Today" size="small" />}
      />
      <AjrakCardRows
        rows={[
          { label: "Total", value: "128", emphasized: true },
          { label: "Completed", value: "96" },
          { label: "Running", value: "24" },
          { label: "Failed", value: "8" },
        ]}
      />
    </AjrakCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Total")).toBeInTheDocument();
    await expect(canvas.getByText("128")).toBeInTheDocument();
  },
};

const SOURCE_ITEMS: {
  tint: AjrakCardTint;
  title: string;
  icon: React.ReactNode;
}[] = [
  { tint: "neutral", title: "Manual entries", icon: <ManageAccountsOutlinedIcon /> },
  { tint: "blue", title: "Partner API", icon: <HubOutlinedIcon /> },
  { tint: "teal", title: "Supplier feed", icon: <DescriptionOutlinedIcon /> },
  { tint: "lime", title: "Nightly import", icon: <MultipleStopIcon /> },
];

/** Data-source list item: drag handle, icon, then title and compact rows. */
function SourceItem({
  tint,
  title,
  icon,
}: {
  tint: AjrakCardTint;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <AjrakCard
      tint={tint}
      onClick={fn()}
      sx={{
        width: 358,
        display: "flex",
        alignItems: "flex-start",
        gap: `${spacing.xs}px`,
        pt: `${spacing.md}px`,
        pb: `${spacing.md}px`,
        pl: `${spacing.xs}px`,
        pr: `${spacing.lg}px`,
      }}
    >
      <Box
        aria-hidden
        sx={{ display: "grid", placeItems: "center", p: "5px", color: field.label }}
      >
        <DragIndicatorIcon sx={{ fontSize: 16 }} />
      </Box>
      <Box sx={{ display: "grid", placeItems: "center", color: field.label, "& svg": { fontSize: 24 } }}>
        {icon}
      </Box>
      <AjrakFlex direction="column" gap="sm" sx={{ flex: 1, minWidth: 0, py: `${spacing.xs}px` }}>
        <AjrakText
          textVariant="headingXs"
          sx={(theme) => ({
            color: text.heading,
            ...theme.applyStyles("dark", { color: dark.text.heading }),
          })}
        >
          {title}
        </AjrakText>
        <AjrakCardRows
          size="compact"
          rows={[
            { label: "Records updated", value: "100" },
            { label: "Created by", value: "Mary Smith" },
            { label: "Last run date", value: "Dec 30, 2024" },
          ]}
        />
      </AjrakFlex>
    </AjrakCard>
  );
}

export const ListItem: Story = {
  name: "List item card",
  parameters: {
    docs: {
      description: {
        story:
          "A list item with a drag handle, an icon, a title and compact rows. The `tint` prop sets the background (`neutral`, `blue`, `teal` or `lime`, e.g. one per data source). The tints reuse the status surface tokens, so they follow the same colours as the status chips. Hover only lifts the shadow; the tint stays. The drag handle is visual only: wire your own drag and drop.",
      },
    },
  },
  render: () => (
    <AjrakFlex direction="column" gap="md">
      {SOURCE_ITEMS.map((item) => (
        <SourceItem key={item.tint} {...item} />
      ))}
    </AjrakFlex>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Manual entries")).toBeInTheDocument();
    await expect(canvas.getAllByText("Records updated")).toHaveLength(4);
    await expect(canvas.getAllByRole("button")).toHaveLength(4);
  },
};

function SelectableCards() {
  const [selected, setSelected] = useState<string | null>("b");
  return (
    <AjrakFlex gap="lg" wrap>
      {["a", "b", "c"].map((id) => (
        <AjrakCard
          key={id}
          selected={selected === id}
          onClick={() => setSelected(id)}
          sx={{ width: 220 }}
        >
          <AjrakCardHeader
            avatar={<AppsOutlinedIcon />}
            title={`Card ${id.toUpperCase()}`}
            subheader={selected === id ? "Selected" : "Click to select"}
          />
        </AjrakCard>
      ))}
    </AjrakFlex>
  );
}

export const States: Story = {
  name: "States (hover, press, selected)",
  parameters: {
    docs: {
      description: {
        story:
          "Click a card to select it. Hover for the lifted shadow and light fill; hold the mouse down for the pressed fill; Tab to see the focus ring.",
      },
    },
  },
  render: () => <SelectableCards />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cardA = canvas.getByRole("button", { name: /card a/i });
    const cardB = canvas.getByRole("button", { name: /card b/i });
    await expect(cardB).toHaveAttribute("aria-pressed", "true");
    await expect(cardA).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(cardA);
    await expect(cardA).toHaveAttribute("aria-pressed", "true");
    await expect(cardB).toHaveAttribute("aria-pressed", "false");
  },
};

export const Clickable: Story = {
  name: "Clickable (whole card)",
  parameters: {
    docs: {
      description: {
        story:
          "Passing `onClick` makes the card interactive: hover, pressed, focus ring, and Enter / Space activation come from `AjrakCard`; no `sx` needed.",
      },
    },
  },
  args: { onClick: fn() },
  render: (args) => (
    <AjrakCard {...args} sx={{ width: 320 }}>
      <AjrakCardHeader
        avatar={<AppsOutlinedIcon />}
        title="Data Source"
        subheader="Open the data source"
      />
    </AjrakCard>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button", { name: /data source/i });
    await userEvent.click(card);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    card.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

export const LongContent: Story = {
  name: "Long content",
  parameters: {
    docs: {
      description: {
        story:
          "A long title and description wrap inside the 320px card instead of overflowing; the header keeps its 16px padding.",
      },
    },
  },
  render: () => (
    <AjrakCard sx={{ width: 320 }}>
      <AjrakCardHeader
        avatar={<AppsOutlinedIcon />}
        title="A very long application title that has to wrap onto more than one line"
        subheader="A long description that keeps going to show how the header copes with extra text in a narrow card"
      />
    </AjrakCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText(/very long application title/i);
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth + 1);
  },
};

export const WithHeader: Story = {
  name: "With header",
  render: () => (
    <AjrakCard sx={{ width: 360 }}>
      <AjrakCardHeader
        avatar={<AjrakAvatar name="Alice Smith" />}
        title="Alice Smith"
        subheader="Updated 2 hours ago"
        action={
          <IconButton aria-label="card actions">
            <MoreVertIcon />
          </IconButton>
        }
      />
      <CardContent>
        <AjrakText textVariant="bodyMd" color="var(--mui-palette-text-secondary)">
          A card with the standard header pattern — avatar, title, subheader, and an action button.
        </AjrakText>
      </CardContent>
    </AjrakCard>
  ),
};

export const WithActions: Story = {
  name: "With header + actions",
  render: () => (
    <AjrakCard sx={{ width: 360 }}>
      <AjrakCardHeader title="Product Template" subheader="2 attributes" />
      <CardContent sx={{ pt: 0 }}>
        <AjrakText textVariant="bodyMd" color="var(--mui-palette-text-secondary)">
          A metadata card with actions at the bottom.
        </AjrakText>
      </CardContent>
      <CardActions sx={{ px: `${spacing.lg}px` }}>
        <AjrakButton size="small">Edit</AjrakButton>
        <AjrakButton size="small" color="error">
          Delete
        </AjrakButton>
      </CardActions>
    </AjrakCard>
  ),
};

export const WithMedia: Story = {
  name: "With media",
  render: () => (
    <AjrakCard sx={{ width: 320 }}>
      <CardMedia
        component="div"
        sx={{
          height: 140,
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
        }}
      />
      <CardContent>
        <AjrakText textVariant="headingSmAlt" gutterBottom>
          Analytics
        </AjrakText>
        <AjrakText textVariant="bodyMd" color="var(--mui-palette-text-secondary)">
          Media-topped cards work by composing `CardMedia` at the top.
        </AjrakText>
      </CardContent>
    </AjrakCard>
  ),
};

export const Raised: Story = {
  render: () => (
    <AjrakFlex gap="lg" wrap>
      <AjrakCard sx={{ width: 220 }}>
        <CardContent>
          <AjrakText textVariant="headingXs">Default</AjrakText>
        </CardContent>
      </AjrakCard>
      <AjrakCard raised sx={{ width: 220 }}>
        <CardContent>
          <AjrakText textVariant="headingXs">Raised</AjrakText>
        </CardContent>
      </AjrakCard>
      <AjrakCard elevation={8} sx={{ width: 220 }}>
        <CardContent>
          <AjrakText textVariant="headingXs">Elevation 8</AjrakText>
        </CardContent>
      </AjrakCard>
    </AjrakFlex>
  ),
};

export const DarkMode: Story = {
  name: "Dark mode check",
  parameters: {
    docs: {
      description: {
        story:
          "Use the Storybook theme toolbar to switch to dark. Titles, descriptions, rows and the interactive fills all switch to their dark tokens.",
      },
    },
  },
  render: () => (
    <AjrakFlex gap="lg" wrap>
      <AjrakCard onClick={fn()} sx={{ width: 320 }}>
        <AjrakCardHeader avatar={<AppsOutlinedIcon />} title="App card" subheader="Description" />
      </AjrakCard>
      <AjrakCard sx={{ width: 320 }}>
        <AjrakCardHeader size="large" title="Jobs" />
        <AjrakCardRows
          rows={[
            { label: "Total", value: "128", emphasized: true },
            { label: "Completed", value: "96" },
          ]}
        />
      </AjrakCard>
    </AjrakFlex>
  ),
};
