import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AjrakCenter,
  AjrakContainer,
  AjrakFlex,
  AjrakGrow,
  AjrakSpacer,
  AjrakStack,
  AjrakText,
} from "../src";

const useVars = () => {
  const t = useTheme();
  return (t.vars?.palette ?? t.palette) as typeof t.palette;
};

const meta: Meta = {
  title: "Primitives/Utilities",
  
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj;

/* ---- AjrakCenter ---- */

export const Center: Story = {
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="lg" sx={{ fontWeight: 600 }}>
          AjrakCenter
        </AjrakText>
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Centers children both horizontally and vertically. Give it a height to see the effect.
        </AjrakText>
        <AjrakCenter sx={{ height: 120, border: `1px dashed ${p.divider}`, borderRadius: 2 }}>
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 6,
              backgroundColor: p.primary.main,
              color: p.primary.contrastText,
              fontWeight: 500,
              fontSize: 13,
            }}
          >
            Centered content
          </div>
        </AjrakCenter>
      </AjrakStack>
    );
  },
};

/* ---- AjrakGrow ---- */

export const Grow: Story = {
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="lg" sx={{ fontWeight: 600 }}>
          AjrakGrow
        </AjrakText>
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Fills remaining flex space (flex: 1, minWidth: 0). Use inside AjrakFlex to push siblings
          apart.
        </AjrakText>
        <AjrakFlex gap="sm" sx={{ border: `1px dashed ${p.divider}`, borderRadius: 2, p: 1 }}>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              backgroundColor: p.action.selected,
              color: p.text.primary,
              fontSize: 13,
            }}
          >
            Fixed
          </div>
          <AjrakGrow
            sx={{
              p: 1.5,
              borderRadius: "6px",
              backgroundColor: p.primary.main,
              color: p.primary.contrastText,
              fontSize: 13,
              textAlign: "center",
            }}
          >
            Grows to fill
          </AjrakGrow>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              backgroundColor: p.action.selected,
              color: p.text.primary,
              fontSize: 13,
            }}
          >
            Fixed
          </div>
        </AjrakFlex>
      </AjrakStack>
    );
  },
};

/* ---- AjrakSpacer ---- */

export const SpacerFixed: Story = {
  name: "Spacer (fixed size)",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="lg" sx={{ fontWeight: 600 }}>
          AjrakSpacer — fixed size
        </AjrakText>
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Creates a fixed-size aria-hidden gap between items.
        </AjrakText>
        <AjrakStack gap="sm">
          {(["sm", "md", "lg", "xl", "2xl"] as const).map((s) => (
            <AjrakFlex key={s} align="center">
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  backgroundColor: p.primary.main,
                  color: p.primary.contrastText,
                  fontSize: 13,
                }}
              >
                Before
              </div>
              <AjrakSpacer size={s} />
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  backgroundColor: p.action.selected,
                  color: p.text.primary,
                  fontSize: 13,
                }}
              >
                After (size="{s}")
              </div>
            </AjrakFlex>
          ))}
        </AjrakStack>
      </AjrakStack>
    );
  },
};

export const SpacerFlex: Story = {
  name: "Spacer (flex)",
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="lg" sx={{ fontWeight: 600 }}>
          AjrakSpacer — flex
        </AjrakText>
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Acts as a flex-grow spacer, pushing siblings apart.
        </AjrakText>
        <AjrakFlex
          align="center"
          sx={{ border: `1px dashed ${p.divider}`, borderRadius: 2, p: 1 }}
        >
          <div style={{ fontWeight: 600, color: p.text.primary }}>Logo</div>
          <AjrakSpacer flex />
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              backgroundColor: p.primary.main,
              color: p.primary.contrastText,
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            Sign In
          </div>
        </AjrakFlex>
      </AjrakStack>
    );
  },
};

/* ---- AjrakContainer ---- */

export const Container: Story = {
  render: () => {
    const p = useVars();
    return (
      <AjrakStack gap="md">
        <AjrakText size="lg" sx={{ fontWeight: 600 }}>
          AjrakContainer
        </AjrakText>
        <AjrakText size="sm" sx={{ color: "text.secondary" }}>
          Centered max-width wrapper. Wraps MUI Container.
        </AjrakText>
        <AjrakStack gap="sm">
          {(["sm", "md", "lg", "xl"] as const).map((mw) => (
            <AjrakContainer key={mw} maxWidth={mw}>
              <div
                style={{
                  padding: 16,
                  borderRadius: 6,
                  textAlign: "center",
                  backgroundColor: p.action.selected,
                  color: p.text.primary,
                  fontSize: 13,
                }}
              >
                maxWidth="{mw}"
              </div>
            </AjrakContainer>
          ))}
        </AjrakStack>
      </AjrakStack>
    );
  },
};
