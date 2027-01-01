import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type React from "react";
import { AjrakFlex, AjrakStack, AjrakText, AjrakHide, AjrakShow } from "../src";

const useVars = () => {
  const t = useTheme();
  return (t.vars?.palette ?? t.palette) as typeof t.palette;
};

const Tag = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <div
    style={{
      padding: "8px 16px",
      borderRadius: 6,
      backgroundColor: color,
      color: "#fff",
      fontSize: 13,
      fontWeight: 600,
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

const meta: Meta = {
  title: "Primitives/AjrakVisibility",
  
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj;

export const ShowAbove: Story = {
  name: "Show above",
  render: () => {
    const _p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Each item only appears at or above its breakpoint. Resize viewport.
        </AjrakText>
        <AjrakStack gap="sm">
          <AjrakShow above="xs">
            <Tag color="#1976d2">Visible xs+</Tag>
          </AjrakShow>
          <AjrakShow above="sm">
            <Tag color="#2e7d32">Visible sm+ (600px+)</Tag>
          </AjrakShow>
          <AjrakShow above="md">
            <Tag color="#B45309">Visible md+ (900px+)</Tag>
          </AjrakShow>
          <AjrakShow above="lg">
            <Tag color="#9c27b0">Visible lg+ (1200px+)</Tag>
          </AjrakShow>
          <AjrakShow above="xl">
            <Tag color="#d32f2f">Visible xl+ (1440px+)</Tag>
          </AjrakShow>
        </AjrakStack>
      </AjrakStack>
    );
  },
};

export const ShowBelow: Story = {
  name: "Show below",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Each item only appears below its breakpoint. Resize viewport.
      </AjrakText>
      <AjrakStack gap="sm">
        <AjrakShow below="sm">
          <Tag color="#1976d2">Visible below sm (&lt;600px)</Tag>
        </AjrakShow>
        <AjrakShow below="md">
          <Tag color="#2e7d32">Visible below md (&lt;900px)</Tag>
        </AjrakShow>
        <AjrakShow below="lg">
          <Tag color="#B45309">Visible below lg (&lt;1200px)</Tag>
        </AjrakShow>
        <AjrakShow below="xl">
          <Tag color="#9c27b0">Visible below xl (&lt;1440px)</Tag>
        </AjrakShow>
      </AjrakStack>
    </AjrakStack>
  ),
};

export const HideAbove: Story = {
  name: "Hide above",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Items are hidden at or above the specified breakpoint.
      </AjrakText>
      <AjrakStack gap="sm">
        <AjrakHide above="md">
          <Tag color="#B45309">Hidden md+ (≥900px)</Tag>
        </AjrakHide>
        <AjrakHide above="lg">
          <Tag color="#9c27b0">Hidden lg+ (≥1200px)</Tag>
        </AjrakHide>
        <AjrakHide above="xl">
          <Tag color="#d32f2f">Hidden xl+ (≥1440px)</Tag>
        </AjrakHide>
      </AjrakStack>
    </AjrakStack>
  ),
};

export const HideBelow: Story = {
  name: "Hide below",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Items are hidden below the specified breakpoint.
      </AjrakText>
      <AjrakStack gap="sm">
        <AjrakHide below="sm">
          <Tag color="#1976d2">Hidden below sm (&lt;600px)</Tag>
        </AjrakHide>
        <AjrakHide below="md">
          <Tag color="#2e7d32">Hidden below md (&lt;900px)</Tag>
        </AjrakHide>
        <AjrakHide below="lg">
          <Tag color="#B45309">Hidden below lg (&lt;1200px)</Tag>
        </AjrakHide>
      </AjrakStack>
    </AjrakStack>
  ),
};

export const MobileDesktopSwap: Story = {
  name: "Mobile ↔ Desktop swap",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Different content on mobile vs desktop — pure CSS, no JS.
      </AjrakText>
      <AjrakShow below="md">
        <Tag color="#1976d2">📱 Mobile navigation (hamburger)</Tag>
      </AjrakShow>
      <AjrakShow above="md">
        <Tag color="#2e7d32">🖥️ Desktop navigation (full sidebar)</Tag>
      </AjrakShow>
    </AjrakStack>
  ),
};

export const CombinedRange: Story = {
  name: "Combined range (above + below)",
  render: () => (
    <AjrakStack gap="md">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Visible only between sm and lg (600px–1200px). Resize to see it appear/disappear.
      </AjrakText>
      <AjrakShow above="sm" below="lg">
        <Tag color="#B45309">Visible only sm–lg (600px to 1200px)</Tag>
      </AjrakShow>
    </AjrakStack>
  ),
};

export const RealWorldPattern: Story = {
  name: "Real-world layout pattern",
  render: () => {
    const p = useVars();
    const Sidebar = () => (
      <div
        style={{
          width: 200,
          padding: 16,
          borderRadius: 8,
          backgroundColor: p.action.selected,
          color: p.text.primary,
        }}
      >
        <AjrakText size="sm" sx={{ fontWeight: 600 }}>
          Sidebar
        </AjrakText>
        <AjrakText size="xs" sx={{ color: "text.secondary", mt: 1 }}>
          Navigation links…
        </AjrakText>
      </div>
    );
    const Drawer = () => (
      <div
        style={{
          padding: 12,
          borderRadius: 8,
          backgroundColor: p.primary.main,
          color: p.primary.contrastText,
        }}
      >
        <AjrakText size="sm" sx={{ fontWeight: 600 }}>
          ☰ Menu (mobile drawer trigger)
        </AjrakText>
      </div>
    );
    return (
      <AjrakStack gap="md">
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Shows sidebar on desktop, hamburger trigger on mobile.
        </AjrakText>
        <AjrakFlex gap="md">
          <AjrakShow above="md">
            <Sidebar />
          </AjrakShow>
          <AjrakStack gap="sm" sx={{ flex: 1 }}>
            <AjrakShow below="md">
              <Drawer />
            </AjrakShow>
            <div
              style={{
                padding: 24,
                borderRadius: 8,
                border: `1px solid ${p.divider}`,
              }}
            >
              <AjrakText size="md">Main content area</AjrakText>
            </div>
          </AjrakStack>
        </AjrakFlex>
      </AjrakStack>
    );
  },
};
