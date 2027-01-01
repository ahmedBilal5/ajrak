import { useTheme } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type React from "react";
import {
  AjrakCenter,
  AjrakContainer,
  AjrakDivider,
  AjrakFlex,
  AjrakGrid,
  AjrakGrow,
  AjrakInline,
  AjrakSpacer,
  AjrakStack,
  AjrakSurface,
  AjrakText,
} from "../src";

/* Use vars.palette so inline styles respond to dark-mode class toggle */
const useVarsTheme = () => {
  const t = useTheme();
  return { palette: (t.vars?.palette ?? t.palette) as typeof t.palette };
};

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

const Chip = ({ children }: { children: React.ReactNode }) => {
  const t = useVarsTheme();
  return (
    <div
      style={{
        padding: "6px 14px",
        borderRadius: 6,
        backgroundColor: "var(--mui-palette-primary-main)",
        color: "var(--mui-palette-primary-contrastText)",
        fontSize: 13,
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </div>
  );
};

const DemoBox = ({ children, label }: { children: React.ReactNode; label?: string }) => {
  const t = useVarsTheme();
  return (
    <div
      style={{
        border: `1px dashed var(--mui-palette-divider)`,
        borderRadius: 10,
        padding: 16,
        position: "relative",
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            top: -10,
            left: 12,
            padding: "0 6px",
            backgroundColor: "var(--mui-palette-background-paper)",
            fontSize: 11,
            color: "var(--mui-palette-text-secondary)",
            fontFamily: "monospace",
          }}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
};

const Section = ({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}) => {
  const t = useVarsTheme();
  return (
    <section style={{ marginBottom: 48 }}>
      <h3
        style={{
          fontFamily: "'Geist', sans-serif",
          fontSize: 18,
          fontWeight: 600,
          color: "var(--mui-palette-text-primary)",
          margin: "0 0 4px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 13,
          color: "var(--mui-palette-text-secondary)",
          margin: "0 0 6px",
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
      <code
        style={{
          display: "inline-block",
          fontSize: 12,
          padding: "3px 10px",
          borderRadius: 6,
          backgroundColor: "var(--mui-palette-action-selected)",
          color: "var(--mui-palette-text-secondary)",
          marginBottom: 12,
        }}
      >
        {code}
      </code>
      {children}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Layout primitives                                                  */
/* ------------------------------------------------------------------ */

const LayoutSection = () => {
  const t = useVarsTheme();
  return (
    <>
      <Section
        title="AjrakFlex"
        description="General-purpose flexbox container. Controls direction, gap, alignment, wrapping — all with token-based spacing."
        code='<AjrakFlex gap="md" align="center" direction="row">'
      >
        <AjrakFlex gap="sm" direction="column">
          <DemoBox label='gap="md" (row)'>
            <AjrakFlex gap="md" align="center">
              <Chip>Item 1</Chip>
              <Chip>Item 2</Chip>
              <Chip>Item 3</Chip>
            </AjrakFlex>
          </DemoBox>
          <DemoBox label='direction="column" gap="lg"'>
            <AjrakFlex direction="column" gap="lg">
              <Chip>Row A</Chip>
              <Chip>Row B</Chip>
            </AjrakFlex>
          </DemoBox>
          <DemoBox label='wrap={true} gap="sm"'>
            <AjrakFlex wrap gap="sm" sx={{ maxWidth: 280 }}>
              {["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta"].map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </AjrakFlex>
          </DemoBox>
        </AjrakFlex>
      </Section>

      <Section
        title="AjrakStack"
        description="Vertical stack (column direction) with token gap. Shorthand for AjrakFlex direction=column."
        code='<AjrakStack gap="md" align="stretch">'
      >
        <DemoBox label='gap="md"'>
          <AjrakStack gap="md">
            <Chip>First</Chip>
            <Chip>Second</Chip>
            <Chip>Third</Chip>
          </AjrakStack>
        </DemoBox>
      </Section>

      <Section
        title="AjrakInline"
        description="Horizontal flow that wraps automatically — ideal for tag lists, chips, and toolbars."
        code='<AjrakInline gap="sm">'
      >
        <DemoBox label='gap="sm" (wraps at container edge)'>
          <AjrakInline gap="sm" sx={{ maxWidth: 320 }}>
            {["React", "TypeScript", "MUI", "Storybook", "Ajrak", "Tokens", "Design System"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 16,
                    fontSize: 13,
                    backgroundColor: "var(--mui-palette-background-default)",
                    border: `1px solid var(--mui-palette-divider)`,
                    color: "var(--mui-palette-text-primary)",
                  }}
                >
                  {tag}
                </div>
              ),
            )}
          </AjrakInline>
        </DemoBox>
      </Section>

      <Section
        title="AjrakCenter"
        description="Centers children both horizontally and vertically within its bounds."
        code="<AjrakCenter>"
      >
        <DemoBox label="Centers both axes">
          <AjrakCenter sx={{ height: 100 }}>
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 6,
                backgroundColor: "var(--mui-palette-text-primary)",
                color: "var(--mui-palette-background-paper)",
                fontWeight: 500,
              }}
            >
              Centered content
            </div>
          </AjrakCenter>
        </DemoBox>
      </Section>

      <Section
        title="AjrakGrid"
        description="CSS Grid container with token-based gap and template shorthand props."
        code='<AjrakGrid columns="1fr 1fr 1fr" gap="md">'
      >
        <DemoBox label='columns="repeat(3, 1fr)" gap="sm"'>
          <AjrakGrid columns="repeat(3, 1fr)" gap="sm">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                style={{
                  padding: 12,
                  borderRadius: 6,
                  textAlign: "center",
                  backgroundColor: "var(--mui-palette-action-selected)",
                  color: "var(--mui-palette-text-primary)",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Cell {n}
              </div>
            ))}
          </AjrakGrid>
        </DemoBox>
      </Section>

      <Section
        title="AjrakGrow & AjrakSpacer"
        description="AjrakGrow fills available flex space (flex: 1). AjrakSpacer creates fixed or flex-based whitespace."
        code="<AjrakSpacer flex /> or <AjrakSpacer size=&quot;xl&quot; />"
      >
        <AjrakStack gap="sm">
          <DemoBox label="AjrakSpacer flex — pushes right">
            <AjrakFlex align="center">
              <div style={{ fontWeight: 600, color: "var(--mui-palette-text-primary)" }}>Logo</div>
              <AjrakSpacer flex />
              <Chip>Sign In</Chip>
            </AjrakFlex>
          </DemoBox>
          <DemoBox label='AjrakSpacer size="xl" — fixed 24px gap'>
            <AjrakFlex align="center">
              <Chip>Before</Chip>
              <AjrakSpacer size="xl" />
              <Chip>After (24px gap)</Chip>
            </AjrakFlex>
          </DemoBox>
          <DemoBox label="AjrakGrow — fills remaining space">
            <AjrakFlex gap="sm">
              <div
                style={{
                  padding: 12,
                  borderRadius: 6,
                  backgroundColor: "var(--mui-palette-action-selected)",
                  color: "var(--mui-palette-text-primary)",
                  fontSize: 13,
                }}
              >
                Fixed
              </div>
              <AjrakGrow
                sx={{
                  p: 1.5,
                  borderRadius: "6px",
                  backgroundColor: "var(--mui-palette-primary-main)",
                  color: "var(--mui-palette-primary-contrastText)",
                  fontSize: 13,
                  textAlign: "center",
                }}
              >
                Grows to fill
              </AjrakGrow>
              <div
                style={{
                  padding: 12,
                  borderRadius: 6,
                  backgroundColor: "var(--mui-palette-action-selected)",
                  color: "var(--mui-palette-text-primary)",
                  fontSize: 13,
                }}
              >
                Fixed
              </div>
            </AjrakFlex>
          </DemoBox>
        </AjrakStack>
      </Section>

      <Section
        title="AjrakContainer"
        description="Centered max-width container. Wraps MUI Container for page-level horizontal containment."
        code="<AjrakContainer maxWidth=&quot;md&quot;>"
      >
        <DemoBox label='maxWidth="sm"'>
          <AjrakContainer maxWidth="sm">
            <div
              style={{
                padding: 16,
                borderRadius: 6,
                textAlign: "center",
                backgroundColor: "var(--mui-palette-action-selected)",
                color: "var(--mui-palette-text-primary)",
                fontSize: 13,
              }}
            >
              Content constrained to sm breakpoint
            </div>
          </AjrakContainer>
        </DemoBox>
      </Section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  Content primitives                                                 */
/* ------------------------------------------------------------------ */

const ContentSection = () => {
  const t = useVarsTheme();
  return (
    <>
      <Section
        title="AjrakText"
        description="Typography primitive with token-based sizing and composite text variants. Wraps MUI Typography."
        code='<AjrakText size="lg"> or <AjrakText textVariant="headingMd">'
      >
        <AjrakStack gap="sm">
          <DemoBox label="Size scale (xs → 4xl)">
            <AjrakStack gap="xs">
              {(["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const).map((s) => (
                <AjrakFlex key={s} gap="sm" align="baseline">
                  <code
                    style={{
                      width: 36,
                      fontSize: 11,
                      color: "var(--mui-palette-primary-main)",
                      fontWeight: 600,
                    }}
                  >
                    {s}
                  </code>
                  <AjrakText size={s}>The quick brown fox</AjrakText>
                </AjrakFlex>
              ))}
            </AjrakStack>
          </DemoBox>
          <DemoBox label="Text variants">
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
                  <code
                    style={{
                      width: 90,
                      fontSize: 11,
                      color: "var(--mui-palette-primary-main)",
                      fontWeight: 600,
                    }}
                  >
                    {v}
                  </code>
                  <AjrakText textVariant={v}>The quick brown fox</AjrakText>
                </AjrakFlex>
              ))}
            </AjrakStack>
          </DemoBox>
          <DemoBox label="truncate">
            <div style={{ maxWidth: 240 }}>
              <AjrakText truncate>
                This text will be truncated with an ellipsis when it overflows the container width
              </AjrakText>
            </div>
          </DemoBox>
        </AjrakStack>
      </Section>

      <Section
        title="AjrakSurface"
        description="Semantic background container. Wraps MUI Paper with named variants."
        code='<AjrakSurface variant="outlined">'
      >
        <AjrakFlex gap="md" wrap>
          {(["primary", "secondary", "outlined"] as const).map((v) => (
            <AjrakSurface key={v} variant={v} sx={{ p: 2.5, width: 180, borderRadius: "10px" }}>
              <code style={{ fontSize: 11, color: "var(--mui-palette-text-secondary)" }}>variant="{v}"</code>
              <AjrakText size="sm" sx={{ mt: 0.5 }}>
                Content inside a {v} surface
              </AjrakText>
            </AjrakSurface>
          ))}
        </AjrakFlex>
      </Section>

      <Section
        title="AjrakDivider"
        description="Horizontal rule with token-based vertical spacing. Wraps MUI Divider."
        code='<AjrakDivider spacing="md" />'
      >
        <AjrakStack gap="sm">
          {(["none", "sm", "md", "lg", "xl"] as const).map((s) => (
            <DemoBox key={s} label={`spacing="${s}"`}>
              <AjrakText size="sm">Content above</AjrakText>
              <AjrakDivider spacing={s} />
              <AjrakText size="sm">Content below</AjrakText>
            </DemoBox>
          ))}
        </AjrakStack>
      </Section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  Props reference                                                    */
/* ------------------------------------------------------------------ */

const propsData = [
  { name: "AjrakFlex", props: "gap · direction · align · justify · wrap", base: "Box" },
  { name: "AjrakStack", props: "gap · align · justify", base: "Box" },
  { name: "AjrakInline", props: "gap · align", base: "Box" },
  { name: "AjrakCenter", props: "(no custom props)", base: "Box" },
  { name: "AjrakGrow", props: "(flex: 1, minWidth: 0)", base: "Box" },
  { name: "AjrakSpacer", props: "size · flex", base: "Box" },
  { name: "AjrakGrid", props: "gap · columns · rows · align · justify", base: "Box" },
  { name: "AjrakContainer", props: "(MUI Container props)", base: "Container" },
  { name: "AjrakText", props: "size · textVariant · truncate", base: "Typography" },
  { name: "AjrakSurface", props: "variant", base: "Paper" },
  { name: "AjrakDivider", props: "spacing", base: "Divider" },
];

const PropsReference = () => {
  const t = useVarsTheme();
  return (
    <section style={{ marginTop: 48 }}>
      <h3
        style={{
          fontFamily: "'Geist', sans-serif",
          fontSize: 18,
          fontWeight: 600,
          color: "var(--mui-palette-text-primary)",
          margin: "0 0 12px",
        }}
      >
        Quick Reference
      </h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `2px solid var(--mui-palette-divider)`, textAlign: "left" }}>
            <th style={{ padding: "8px 12px", color: "var(--mui-palette-text-primary)" }}>Primitive</th>
            <th style={{ padding: "8px 12px", color: "var(--mui-palette-text-primary)" }}>Custom Props</th>
            <th style={{ padding: "8px 12px", color: "var(--mui-palette-text-primary)" }}>Extends</th>
          </tr>
        </thead>
        <tbody>
          {propsData.map(({ name, props, base }) => (
            <tr key={name} style={{ borderBottom: `1px solid var(--mui-palette-divider)` }}>
              <td style={{ padding: "8px 12px" }}>
                <code style={{ color: "var(--mui-palette-primary-main)", fontWeight: 600, fontSize: 12 }}>
                  {name}
                </code>
              </td>
              <td style={{ padding: "8px 12px", color: "var(--mui-palette-text-secondary)" }}>{props}</td>
              <td style={{ padding: "8px 12px" }}>
                <code style={{ fontSize: 11, color: "var(--mui-palette-text-secondary)" }}>MUI {base}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 12, color: "var(--mui-palette-text-secondary)", marginTop: 8 }}>
        All <code style={{ fontSize: 11 }}>gap</code> and{" "}
        <code style={{ fontSize: 11 }}>spacing</code> props accept the{" "}
        <code style={{ fontSize: 11 }}>Space</code> type: none · xs · sm · md · lg · xl · 2xl · 3xl
        · 4xl
      </p>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

const PrimitivesPage = () => {
  const t = useVarsTheme();
  return (
    <div style={{ maxWidth: 960 }}>
      <h2
        style={{
          fontFamily: "'Geist', sans-serif",
          fontSize: 28,
          fontWeight: 700,
          color: "var(--mui-palette-text-primary)",
          margin: "0 0 4px",
        }}
      >
        Primitives
      </h2>
      <p
        style={{
          fontSize: 14,
          color: "var(--mui-palette-text-secondary)",
          margin: "0 0 32px",
          maxWidth: 640,
          lineHeight: 1.6,
        }}
      >
        Low-level layout and content building blocks. Structure-first, token-driven, fully
        compatible with MUI's <code style={{ fontSize: 12 }}>sx</code> prop. Import from{" "}
        <code style={{ fontSize: 12 }}>@ajrak/primitives</code>.
      </p>

      <LayoutSection />
      <ContentSection />
      <PropsReference />
    </div>
  );
};

const _PrimitiveStoryShell = ({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}) => {
  const t = useVarsTheme();
  return (
    <div style={{ maxWidth: 760 }}>
      <h2
        style={{
          fontFamily: "'Geist', sans-serif",
          fontSize: 24,
          fontWeight: 700,
          color: "var(--mui-palette-text-primary)",
          margin: "0 0 6px",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontSize: 14,
          color: "var(--mui-palette-text-secondary)",
          margin: "0 0 10px",
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
      <code
        style={{
          display: "inline-block",
          padding: "4px 10px",
          borderRadius: 6,
          backgroundColor: "var(--mui-palette-action-selected)",
          color: "var(--mui-palette-text-secondary)",
          fontSize: 12,
          marginBottom: 14,
        }}
      >
        {code}
      </code>
      <DemoBox>{children}</DemoBox>
    </div>
  );
};

const meta: Meta = {
  title: "Primitives",
  component: PrimitivesPage,
  parameters: { layout: "padded" },
};

export default meta;

export const OverviewAndPhilosophy: StoryObj = {
  name: "Overview",
};
