import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type React from "react";
import { AjrakInline, AjrakStack, AjrakText } from "../src";

const useVars = () => {
  const t = useTheme();
  return (t.vars?.palette ?? t.palette) as typeof t.palette;
};

const Tag = ({ children }: { children: React.ReactNode }) => {
  const p = useVars();
  return (
    <div
      style={{
        padding: "4px 12px",
        borderRadius: 16,
        fontSize: 13,
        border: `1px solid ${p.divider}`,
        backgroundColor: p.background.default,
        color: p.text.primary,
      }}
    >
      {children}
    </div>
  );
};

const meta: Meta<typeof AjrakInline> = {
  title: "Primitives/AjrakInline",
  
  component: AjrakInline,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AjrakInline>;

const tags = ["React", "TypeScript", "MUI", "Storybook", "Design System", "Tokens", "Ajrak"];

export const Default: Story = {
  render: () => (
    <AjrakInline gap="sm">
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </AjrakInline>
  ),
};

export const Wrapping: Story = {
  render: () => (
    <AjrakStack gap="sm">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Constrained to 320px — items wrap automatically.
      </AjrakText>
      <AjrakInline gap="sm" sx={{ maxWidth: 320 }}>
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </AjrakInline>
    </AjrakStack>
  ),
};

export const GapScale: Story = {
  name: "Gap scale",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="lg">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((g) => (
          <div key={g}>
            <code style={{ fontSize: 11, color: p.text.secondary }}>{`gap="${g}"`}</code>
            <AjrakInline gap={g} sx={{ mt: 0.5 }}>
              <Tag>A</Tag>
              <Tag>B</Tag>
              <Tag>C</Tag>
              <Tag>D</Tag>
            </AjrakInline>
          </div>
        ))}
      </AjrakStack>
    );
  },
};

export const VerticalAlignment: Story = {
  name: "Vertical alignment",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="lg">
        {(["flex-start", "center", "flex-end", "stretch"] as const).map((a) => (
          <div key={a}>
            <code style={{ fontSize: 11, color: p.text.secondary }}>{`align="${a}"`}</code>
            <AjrakInline
              gap="sm"
              align={a}
              sx={{ height: 64, border: `1px dashed ${p.divider}`, borderRadius: 2, mt: 0.5 }}
            >
              <Tag>Short</Tag>
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 6,
                  fontSize: 13,
                  backgroundColor: p.primary.main,
                  color: p.primary.contrastText,
                }}
              >
                Tall item
              </div>
              <Tag>Med</Tag>
            </AjrakInline>
          </div>
        ))}
      </AjrakStack>
    );
  },
};

export const ResponsiveGap: Story = {
  name: "Responsive gap",
  render: () => (
    <AjrakStack gap="sm">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Tight on mobile, spacious on desktop.
      </AjrakText>
      <AjrakInline gap={{ xs: "xs", md: "md", xl: "xl" }}>
        {tags.slice(0, 5).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </AjrakInline>
    </AjrakStack>
  ),
};
