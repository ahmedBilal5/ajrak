import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type React from "react";
import { AjrakFlex, AjrakStack, AjrakText } from "../src";

const useVars = () => {
  const t = useTheme();
  return (t.vars?.palette ?? t.palette) as typeof t.palette;
};

const Box = ({ children }: { children: React.ReactNode }) => {
  const p = useVars();
  return (
    <div
      style={{
        padding: "8px 16px",
        borderRadius: 6,
        backgroundColor: p.primary.main,
        color: p.primary.contrastText,
        fontSize: 13,
        fontWeight: 500,
      }}
    >
      {children}
    </div>
  );
};

const meta: Meta<typeof AjrakStack> = {
  title: "Primitives/AjrakStack",
  
  component: AjrakStack,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AjrakStack>;

export const Default: Story = {
  render: () => (
    <AjrakStack gap="md">
      <Box>First</Box>
      <Box>Second</Box>
      <Box>Third</Box>
    </AjrakStack>
  ),
};

export const GapScale: Story = {
  name: "Gap scale",
  render: () => {
    const p = useVars();
    return (
      <AjrakFlex gap="2xl" wrap>
        {(["xs", "sm", "md", "lg", "xl"] as const).map((g) => (
          <div key={g}>
            <code style={{ fontSize: 11, color: p.text.secondary }}>{`gap="${g}"`}</code>
            <AjrakStack gap={g} sx={{ mt: 0.5 }}>
              <Box>A</Box>
              <Box>B</Box>
              <Box>C</Box>
            </AjrakStack>
          </div>
        ))}
      </AjrakFlex>
    );
  },
};

export const Alignment: Story = {
  render: () => {
    const p = useVars();
    return (
      <AjrakFlex gap="2xl" wrap>
        {(["stretch", "flex-start", "center", "flex-end"] as const).map((a) => (
          <div key={a} style={{ width: 180 }}>
            <code style={{ fontSize: 11, color: p.text.secondary }}>{`align="${a}"`}</code>
            <AjrakStack
              gap="sm"
              align={a}
              sx={{ border: `1px dashed ${p.divider}`, borderRadius: 2, p: 1, mt: 0.5 }}
            >
              <Box>Short</Box>
              <Box>A wider item</Box>
              <Box>Med</Box>
            </AjrakStack>
          </div>
        ))}
      </AjrakFlex>
    );
  },
};

export const ResponsiveGap: Story = {
  name: "Responsive gap",
  render: () => (
    <AjrakStack gap="sm">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Tight gap on mobile, spacious on desktop. Resize viewport.
      </AjrakText>
      <AjrakStack gap={{ xs: "xs", md: "lg", xl: "2xl" }}>
        <Box>Step 1</Box>
        <Box>Step 2</Box>
        <Box>Step 3</Box>
      </AjrakStack>
    </AjrakStack>
  ),
};
