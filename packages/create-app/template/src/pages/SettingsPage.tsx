import { AjrakSwitch, AjrakToggleButtonGroup, useToast } from "@ajrak/components";
import {
  AjrakForm,
  AjrakFormActions,
  AjrakFormRow,
  AjrakFormTextField,
  zodResolver,
} from "@ajrak/forms";
import NotificationsOutlined from "@ajrak/icons/NotificationsOutlined";
import PaletteOutlined from "@ajrak/icons/PaletteOutlined";
import PersonOutlined from "@ajrak/icons/PersonOutlined";
import { AjrakSettingsGroup, AjrakSettingsPage, AjrakSettingsRow } from "@ajrak/patterns";
import { useSafeThemeMode } from "@ajrak/theme";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "../router";
import { routePath } from "../routes";

const profileSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.email("Enter an email address like name@example.com."),
});
type Profile = z.infer<typeof profileSchema>;

function Profile() {
  const toast = useToast();
  const form = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "Jane Doe", email: "jane@example.com" },
    mode: "onTouched",
  });
  return (
    <AjrakSettingsGroup title="Personal details">
      <AjrakForm
        form={form}
        aria-label="Personal details"
        errorSummary={false}
        gap="xlsm"
        onSubmit={async (values) => {
          form.reset(values);
          toast({ title: "Profile saved", severity: "success" });
        }}
        sx={{ py: 2.5 }}
      >
        <AjrakFormRow>
          <AjrakFormTextField<Profile> name="name" label="Name" autoComplete="name" />
          <AjrakFormTextField<Profile>
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
          />
        </AjrakFormRow>
        <AjrakFormActions disableUntilDirty onCancel={() => form.reset()} />
      </AjrakForm>
    </AjrakSettingsGroup>
  );
}

function Appearance() {
  const mode = useSafeThemeMode();
  return (
    <AjrakSettingsGroup title="Theme">
      <AjrakSettingsRow label="Mode" description="System follows your device's setting.">
        <AjrakToggleButtonGroup
          aria-label="Mode"
          size="small"
          value={mode?.mode ?? "system"}
          onChange={(_, value) => value && mode?.setMode(value)}
          disabled={!mode}
          items={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "system", label: "System" },
          ]}
        />
      </AjrakSettingsRow>
    </AjrakSettingsGroup>
  );
}

function Notifications() {
  const [digest, setDigest] = useState(true);
  return (
    <AjrakSettingsGroup title="Email">
      <AjrakSettingsRow
        label="Weekly digest"
        description="A summary of your projects every Monday."
        htmlFor="digest"
      >
        <AjrakSwitch id="digest" checked={digest} onChange={() => setDigest((v) => !v)} />
      </AjrakSettingsRow>
    </AjrakSettingsGroup>
  );
}

const SECTIONS = [
  { id: "profile", label: "Profile", icon: <PersonOutlined />, content: <Profile /> },
  { id: "appearance", label: "Appearance", icon: <PaletteOutlined />, content: <Appearance /> },
  {
    id: "notifications",
    label: "Notifications",
    icon: <NotificationsOutlined />,
    content: <Notifications />,
  },
];

/** A settings page: sections on the left, groups of rows on the right. */
export function SettingsPage({ section }: { section?: string }) {
  const { navigate } = useRouter();
  return (
    <AjrakSettingsPage
      title="Settings"
      sections={SECTIONS}
      section={SECTIONS.find((s) => s.id === section)?.id ?? "profile"}
      onSectionChange={(id) =>
        navigate(routePath({ name: "settings", section: id }), { replace: true })
      }
    />
  );
}
