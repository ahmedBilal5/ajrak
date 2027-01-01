import { AjrakButton } from "@ajrak/components";
import {
  AjrakFormCheckbox,
  AjrakFormNumberField,
  AjrakFormRadioGroup,
  AjrakFormRow,
  AjrakFormSelect,
  AjrakFormTextField,
  AjrakWizard,
  zodResolver,
} from "@ajrak/forms";
import { AjrakStack, AjrakText } from "@ajrak/primitives";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  workspace: z.string().trim().min(2, "Enter a workspace name of at least 2 characters."),
  url: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]{3,}$/, "Use 3 or more lowercase letters, numbers or dashes."),
  size: z.string().min(1, "Choose your team size."),
  plan: z.string(),
  seats: z
    .number({ error: "Enter the number of seats." })
    .min(1, "Add at least 1 seat.")
    .nullable(),
  terms: z.boolean().refine((v) => v, "Accept the terms to create the workspace."),
});
type Values = z.input<typeof schema>;

const PLANS: Record<string, string> = {
  starter: "Starter",
  growth: "Growth",
  enterprise: "Enterprise",
};

const EMPTY: Values = {
  workspace: "",
  url: "",
  size: "",
  plan: "growth",
  seats: 10,
  terms: false,
};

/** A sign-up flow: AjrakWizard with Zod validation, an error summary and a review step. */
export function WorkspaceWizard() {
  const [created, setCreated] = useState<string | null>(null);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
    mode: "onTouched",
  });

  return (
    <AjrakStack
      gap="lg"
      sx={{ p: 3, height: "100%", overflowY: "auto", bgcolor: "background.default" }}
    >
      <AjrakStack gap="xs">
        <AjrakText component="h3" textVariant="headingMd" sx={{ m: 0 }}>
          Create a workspace
        </AjrakText>
        <AjrakText textVariant="bodyMd" color="text.secondary">
          Three steps. Try continuing with a field empty.
        </AjrakText>
      </AjrakStack>
      {created ? (
        <AjrakStack gap="md" role="status" sx={{ alignItems: "flex-start" }}>
          <AjrakText textVariant="bodyLg">Created {created}.</AjrakText>
          <AjrakButton
            variant="outlined"
            onClick={() => {
              form.reset(EMPTY);
              setCreated(null);
            }}
          >
            Start again
          </AjrakButton>
        </AjrakStack>
      ) : (
        <AjrakWizard
          form={form}
          sx={{ maxWidth: 640 }}
          submitLabel="Create workspace"
          onSubmit={async (values) => {
            await new Promise((r) => setTimeout(r, 500));
            setCreated(values.workspace);
          }}
          steps={[
            {
              id: "workspace",
              label: "Workspace",
              description: "Name it after your company or team.",
              fields: ["workspace", "url", "size"],
              content: (
                <>
                  <AjrakFormTextField<Values> name="workspace" label="Workspace name" />
                  <AjrakFormTextField<Values>
                    name="url"
                    label="Workspace URL"
                    helperText="app.example.com/your-url"
                    slotProps={{ htmlInput: { autoCapitalize: "none", spellCheck: false } }}
                  />
                  <AjrakFormSelect<Values>
                    name="size"
                    label="Team size"
                    options={[
                      { value: "1-10", label: "1–10 people" },
                      { value: "11-50", label: "11–50 people" },
                      { value: "51+", label: "51 or more" },
                    ]}
                  />
                </>
              ),
            },
            {
              id: "plan",
              label: "Plan",
              description: "You can change plans at any time.",
              fields: ["plan", "seats", "terms"],
              content: (
                <>
                  <AjrakFormRadioGroup<Values>
                    name="plan"
                    label="Plan"
                    options={[
                      { value: "starter", label: "Starter · $12 per seat" },
                      { value: "growth", label: "Growth · $24 per seat" },
                      { value: "enterprise", label: "Enterprise · custom pricing" },
                    ]}
                  />
                  <AjrakFormRow>
                    <AjrakFormNumberField<Values>
                      name="seats"
                      label="Seats"
                      min={1}
                      maximumFractionDigits={0}
                    />
                  </AjrakFormRow>
                  <AjrakFormCheckbox<Values> name="terms" label="I accept the terms of service" />
                </>
              ),
            },
          ]}
          review={(values) => (
            <AjrakStack gap="xs">
              <AjrakText textVariant="bodyMd">
                {values.workspace} at app.example.com/{values.url}
              </AjrakText>
              <AjrakText textVariant="bodyMd" color="text.secondary">
                {PLANS[values.plan]} plan, {values.seats ?? 0} seats, {values.size} people
              </AjrakText>
            </AjrakStack>
          )}
        />
      )}
    </AjrakStack>
  );
}
