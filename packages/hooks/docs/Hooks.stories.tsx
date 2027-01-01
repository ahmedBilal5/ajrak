import {
  AjrakButton,
  AjrakChip,
  AjrakDialog,
  AjrakSwitch,
  AjrakTextField,
} from "@ajrak/components";
import {
  formatCurrency,
  formatDate,
  formatFileSize,
  formatHotkey,
  formatNumber,
  formatPercent,
  formatRelativeTime,
  useClipboard,
  useDebounce,
  useDisclosure,
  useHotkeys,
  useLocalStorage,
  useRelativeTime,
} from "@ajrak/hooks";
import { AjrakInline, AjrakStack, AjrakText } from "@ajrak/primitives";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useMemo, useState } from "react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

const meta = {
  title: "Foundations/Hooks and formatting",
  tags: ["test"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const CUSTOMERS = ["Acme", "Northwind", "Contoso", "Meadow", "Granite", "Riverside", "Harbor"];

export const Disclosure: Story = {
  render: function Render() {
    const dialog = useDisclosure();
    return (
      <>
        <AjrakButton variant="outlined" onClick={dialog.onOpen}>
          Open details
        </AjrakButton>
        <AjrakDialog
          open={dialog.open}
          onClose={dialog.onClose}
          title="Invoice INV-1042"
          content="Due 12 March 2026 · Acme"
          actions={[{ label: "Close", variant: "outlined", onClick: dialog.onClose }]}
        />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open details" }));
    const dialog = await screen.findByRole("dialog");
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};

export const Debounce: Story = {
  render: function Render() {
    const [query, setQuery] = useState("");
    const debounced = useDebounce(query, 300);
    const results = useMemo(
      () => CUSTOMERS.filter((c) => c.toLowerCase().includes(debounced.toLowerCase())),
      [debounced],
    );
    return (
      <AjrakStack gap="md" sx={{ maxWidth: 360 }}>
        <AjrakTextField
          label="Search customers"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <AjrakText variant="body2" color="text.secondary">
          Filtering for “{debounced}” · {results.length} found
        </AjrakText>
        <AjrakInline gap="xs">
          {results.map((c) => (
            <AjrakChip key={c} label={c} />
          ))}
        </AjrakInline>
      </AjrakStack>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Search customers"), "nor");
    // The filter waits until typing stops.
    await waitFor(() => expect(canvas.getByText("Filtering for “nor” · 1 found")).toBeVisible());
  },
};

export const Hotkeys: Story = {
  render: function Render() {
    const [count, setCount] = useState(0);
    useHotkeys("mod+k", () => setCount((c) => c + 1));
    return (
      <AjrakStack gap="sm">
        <AjrakText variant="body2">
          Press <kbd>{formatHotkey("mod+k")}</kbd> anywhere in this story.
        </AjrakText>
        <AjrakText variant="body2" color="text.secondary">
          Pressed {count} times
        </AjrakText>
      </AjrakStack>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mod = /mac/i.test(navigator.platform) ? "Meta" : "Control";
    await userEvent.keyboard(`{${mod}>}k{/${mod}}`);
    await expect(await canvas.findByText("Pressed 1 times")).toBeVisible();
  },
};

export const Clipboard: Story = {
  render: function Render() {
    const { copy, copied, error } = useClipboard();
    const key = "example-key-0000…3333";
    return (
      <AjrakInline gap="sm">
        <AjrakText variant="body2" sx={{ fontFamily: "monospace" }}>
          {key}
        </AjrakText>
        <AjrakButton size="small" variant="outlined" onClick={() => copy(key)}>
          {copied ? "Copied" : "Copy"}
        </AjrakButton>
        {error && (
          <AjrakText variant="body2" color="error.main">
            {error.message}
          </AjrakText>
        )}
      </AjrakInline>
    );
  },
};

export const LocalStorage: Story = {
  render: function Render() {
    const [compact, setCompact, reset] = useLocalStorage("ajrak-docs-compact", false);
    return (
      <AjrakInline gap="md">
        <AjrakSwitch
          label="Compact rows"
          checked={compact}
          onChange={(_e, checked) => setCompact(checked)}
        />
        <AjrakButton size="small" variant="text" onClick={reset}>
          Reset
        </AjrakButton>
        <AjrakText variant="body2" color="text.secondary">
          Reload the page: the choice stays.
        </AjrakText>
      </AjrakInline>
    );
  },
};

function Ago({ minutes }: { minutes: number }) {
  const [at] = useState(() => Date.now() - minutes * 60_000);
  return <time dateTime={new Date(at).toISOString()}>{useRelativeTime(at)}</time>;
}

export const RelativeTime: Story = {
  render: () => (
    <AjrakStack gap="xs">
      <AjrakText variant="body2">
        Comment posted <Ago minutes={0} />
      </AjrakText>
      <AjrakText variant="body2">
        Invoice sent <Ago minutes={42} />
      </AjrakText>
      <AjrakText variant="body2">
        Account created <Ago minutes={60 * 24 * 3} />
      </AjrakText>
    </AjrakStack>
  ),
};

const SAMPLE_DATE = "2026-03-12T14:05:00Z";

export const Formatting: Story = {
  render: function Render() {
    const [locale, setLocale] = useState("en-US");
    const rows: [string, string][] = [
      ["formatDate(d)", formatDate(SAMPLE_DATE, "date", { locale, timeZone: "UTC" })],
      ["formatDate(d, 'datetime')", formatDate(SAMPLE_DATE, "datetime", { locale, timeZone: "UTC" })],
      ["formatRelativeTime(d − 3h)", formatRelativeTime(Date.now() - 3 * 3600_000, { locale })],
      ["formatNumber(1234567.89)", formatNumber(1234567.89, { locale })],
      ["formatNumber(1234567, compact)", formatNumber(1234567, { locale, notation: "compact" })],
      ["formatCurrency(1499.5, 'EUR')", formatCurrency(1499.5, "EUR", { locale })],
      ["formatPercent(0.256)", formatPercent(0.256, { locale })],
      ["formatFileSize(1536000)", formatFileSize(1_536_000, { locale })],
    ];
    return (
      <AjrakStack gap="md">
        <AjrakInline gap="xs">
          {["en-US", "en-GB", "de-DE", "fr-FR", "ja-JP", "ar-EG"].map((l) => (
            <AjrakChip
              key={l}
              label={l}
              variant={l === locale ? "filled" : "outlined"}
              onClick={() => setLocale(l)}
            />
          ))}
        </AjrakInline>
        <AjrakStack gap="xs" component="dl" sx={{ m: 0 }}>
          {rows.map(([call, out]) => (
            <AjrakInline key={call} gap="md">
              <AjrakText
                component="dt"
                variant="body2"
                color="text.secondary"
                sx={{ fontFamily: "monospace", minWidth: 280 }}
              >
                {call}
              </AjrakText>
              <AjrakText component="dd" variant="body2" sx={{ m: 0 }}>
                {out}
              </AjrakText>
            </AjrakInline>
          ))}
        </AjrakStack>
      </AjrakStack>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("€1,499.50")).toBeVisible();
    await userEvent.click(canvas.getByText("de-DE"));
    await expect(canvas.getByText("1.234.567,89")).toBeVisible();
  },
};
