import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AjrakFlex, AjrakStack, AjrakText } from "../src";

const useVars = () => {
  const t = useTheme();
  return (t.vars?.palette ?? t.palette) as typeof t.palette;
};

const meta: Meta<typeof AjrakText> = {
  title: "Primitives/AjrakText",
  
  component: AjrakText,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AjrakText>;

export const SizeScale: Story = {
  name: "Size scale",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="xs">
        {(["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const).map((s) => (
          <AjrakFlex key={s} gap="sm" align="baseline">
            <code style={{ width: 36, fontSize: 11, color: p.primary.main, fontWeight: 600 }}>
              {s}
            </code>
            <AjrakText size={s}>The quick brown fox</AjrakText>
          </AjrakFlex>
        ))}
      </AjrakStack>
    );
  },
};

export const TextVariants: Story = {
  name: "Text variants",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="xs">
        {(
          [
            "headingLg",
            "headingMd",
            "headingSm",
            "bodyLg",
            "bodyMd",
            "bodySm",
            "uiLg",
            "uiMd",
          ] as const
        ).map((v) => (
          <AjrakFlex key={v} gap="sm" align="baseline">
            <code style={{ width: 90, fontSize: 11, color: p.primary.main, fontWeight: 600 }}>
              {v}
            </code>
            <AjrakText textVariant={v}>The quick brown fox</AjrakText>
          </AjrakFlex>
        ))}
      </AjrakStack>
    );
  },
};

export const Truncate: Story = {
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Text is truncated with ellipsis when it overflows the container.
      </AjrakText>
      <div style={{ maxWidth: 240 }}>
        <AjrakText truncate>
          This text will be truncated with an ellipsis when it overflows the container width
        </AjrakText>
      </div>
      <div style={{ maxWidth: 300 }}>
        <AjrakText size="lg" truncate>
          A longer heading that also gets truncated at a different width
        </AjrakText>
      </div>
    </AjrakStack>
  ),
};

export const ResponsiveSize: Story = {
  name: "Responsive size",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Text size changes at breakpoints. Resize the viewport.
      </AjrakText>
      <AjrakText size={{ xs: "md", sm: "lg", md: "xl", lg: "2xl", xl: "4xl" }}>
        Responsive heading
      </AjrakText>
      <AjrakText size={{ xs: "sm", md: "md", lg: "lg" }}>
        Responsive body text — smaller on mobile, larger on desktop.
      </AjrakText>
    </AjrakStack>
  ),
};

export const WithMUIProps: Story = {
  name: "MUI Typography props",
  render: () => (
    <AjrakStack gap="sm">
      <AjrakText component="span" sx={{ color: "primary.main", fontWeight: 600 }}>
        Rendered as span with custom color
      </AjrakText>
      <AjrakText variant="h4">Using MUI variant="h4"</AjrakText>
      <AjrakText sx={{ fontStyle: "italic", color: "text.secondary" }}>
        Italic via sx prop
      </AjrakText>
    </AjrakStack>
  ),
};
