import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { classNames } from "@/shared/lib/classNames";
import { ANNOUNCEMENT_SETTINGS, COMMUNITY_SETTINGS, QUALITY_SETTINGS, SIGN_IN_SETTINGS } from "../lib/settingGroups";
import { useSaveSettings } from "../queries/useSettings";
import { SITE_SETTINGS_SCHEMA } from "../schemas/settingsSchema";
import type { SettingsFormProps, SiteSettings } from "../types/settings";
import { SettingGroup } from "./SettingGroup";

export function SettingsForm({ settings }: SettingsFormProps) {
  const { mutate: saveSettings, isPending } = useSaveSettings();
  const { register, control, handleSubmit, reset, formState } = useForm<SiteSettings>({
    resolver: zodResolver(SITE_SETTINGS_SCHEMA),
    values: settings,
  });
  const [announcement, showsAnnouncement] = useWatch({ control, name: ["announcement", "showsAnnouncement"] });

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit((changed) => saveSettings(changed))(event)}
      className="max-w-3xl"
    >
      <SettingGroup title="Community" settings={COMMUNITY_SETTINGS} control={control} />
      <SettingGroup title="Sign-in" settings={SIGN_IN_SETTINGS} control={control} />
      <SettingGroup title="Announcement" settings={ANNOUNCEMENT_SETTINGS} control={control}>
        <div className="flex flex-col gap-3 pt-2">
          <TextField label="Text" error={formState.errors.announcement?.message} {...register("announcement")} />
          <p
            className={classNames(
              "rounded-lg bg-accent px-3.5 py-2.5 text-center font-bold text-ink-950",
              !showsAnnouncement && "opacity-40",
            )}
          >
            {announcement || "Your announcement appears here"}
          </p>
        </div>
      </SettingGroup>
      <SettingGroup title="Video qualities" settings={QUALITY_SETTINGS} control={control} />
      {formState.isDirty ? (
        <div className="sticky bottom-0 mt-7 flex flex-wrap items-center gap-2.5 rounded-4xl bg-strong py-3 pr-3 pl-5 font-bold text-inverse">
          <span className="mr-auto">You have unsaved changes</span>
          <Button type="button" tone="ghost" size="sm" className="text-inverse" onClick={() => reset(settings)}>
            Discard
          </Button>
          <Button type="submit" size="sm" isBusy={isPending}>
            Save changes
          </Button>
        </div>
      ) : null}
    </form>
  );
}
