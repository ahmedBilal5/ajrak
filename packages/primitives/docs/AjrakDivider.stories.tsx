import type { Meta, StoryObj } from "@storybook/react-vite";
import { AjrakDivider, AjrakStack, AjrakText } from "../src";

const meta: Meta<typeof AjrakDivider> = {
  title: "Primitives/AjrakDivider",
  
  component: AjrakDivider,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AjrakDivider>;

export const Default: Story = {
  render: () => (
    <AjrakStack>
      <AjrakText size="sm">Content above</AjrakText>
      <AjrakDivider />
      <AjrakText size="sm">Content below</AjrakText>
    </AjrakStack>
  ),
};

export const SpacingScale: Story = {
  name: "Spacing scale",
  render: () => (
    <AjrakStack gap="lg">
      {(["none", "xs", "sm", "md", "lg", "xl", "2xl"] as const).map((s) => (
        <div
          key={s}
          style={{ border: "1px dashed var(--mui-palette-divider)", borderRadius: 8, padding: 12 }}
        >
          <code style={{ fontSize: 11, color: "var(--mui-palette-text-secondary)" }}>
            spacing="{s}"
          </code>
          <AjrakText size="sm">Above</AjrakText>
          <AjrakDivider spacing={s} />
          <AjrakText size="sm">Below</AjrakText>
        </div>
      ))}
    </AjrakStack>
  ),
};
