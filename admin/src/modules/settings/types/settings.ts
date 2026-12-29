import type { ReactNode } from "react";
import type { Control } from "react-hook-form";
import type * as zod from "zod";
import type { SITE_SETTINGS_SCHEMA } from "../schemas/settingsSchema";

export type SiteSettings = zod.infer<typeof SITE_SETTINGS_SCHEMA>;

export type SwitchSettingName = Exclude<keyof SiteSettings, "announcement">;

export type SwitchSetting = Readonly<{ name: SwitchSettingName; label: string; description: string }>;

export type SettingGroupProps = Readonly<{
  title: string;
  settings: readonly SwitchSetting[];
  control: Control<SiteSettings>;
  children?: ReactNode;
}>;

export type SettingsFormProps = Readonly<{ settings: SiteSettings }>;
