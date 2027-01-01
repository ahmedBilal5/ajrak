import type { Meta, StoryObj } from "@storybook/react-vite";
import { AjrakFlex, AjrakStack, AjrakSurface, AjrakText } from "../src";

const meta: Meta<typeof AjrakSurface> = {
  title: "Primitives/AjrakSurface",
  
  component: AjrakSurface,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AjrakSurface>;

export const Variants: Story = {
  render: () => (
    <AjrakFlex gap="md" wrap>
      {(["primary", "secondary", "outlined"] as const).map((v) => (
        <AjrakSurface key={v} variant={v} sx={{ p: 2.5, width: 200, borderRadius: "10px" }}>
          <code style={{ fontSize: 11, color: "var(--mui-palette-text-secondary)" }}>
            variant="{v}"
          </code>
          <AjrakText size="sm" sx={{ mt: 0.5 }}>
            Content inside a {v} surface
          </AjrakText>
        </AjrakSurface>
      ))}
    </AjrakFlex>
  ),
};

export const Elevation: Story = {
  render: () => (
    <AjrakStack gap="sm">
      <AjrakText size="sm" sx={{ color: "text.secondary" }}>
        Elevation levels on primary variant (outlined ignores elevation).
      </AjrakText>
      <AjrakFlex gap="md" wrap>
        {[0, 1, 2, 4, 8, 12].map((e) => (
          <AjrakSurface
            key={e}
            elevation={e}
            sx={{ p: 2, width: 120, borderRadius: "8px", textAlign: "center" }}
          >
            <AjrakText size="sm">elevation={e}</AjrakText>
          </AjrakSurface>
        ))}
      </AjrakFlex>
    </AjrakStack>
  ),
};

export const CardPattern: Story = {
  name: "Card pattern",
  render: () => (
    <AjrakFlex gap="md" wrap>
      {[
        { title: "Revenue", value: "$12,340", trend: "+5.2%" },
        { title: "Orders", value: "1,284", trend: "+12.1%" },
        { title: "Customers", value: "932", trend: "-2.3%" },
      ].map((card) => (
        <AjrakSurface
          key={card.title}
          variant="outlined"
          sx={{ p: 2.5, width: 200, borderRadius: "10px" }}
        >
          <AjrakText size="sm" sx={{ color: "text.secondary" }}>
            {card.title}
          </AjrakText>
          <AjrakText size="2xl" sx={{ fontWeight: 700, mt: 0.5 }}>
            {card.value}
          </AjrakText>
          <AjrakText
            size="xs"
            sx={{ color: card.trend.startsWith("+") ? "success.main" : "error.main", mt: 0.5 }}
          >
            {card.trend}
          </AjrakText>
        </AjrakSurface>
      ))}
    </AjrakFlex>
  ),
};
