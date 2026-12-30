import type { ReactNode } from "react";
import type { Control } from "react-hook-form";
import type { DataOf } from "@/core/http";

export type SiteSettings = DataOf<"/admin/settings">;

export type SwitchSettingName = Exclude<keyof SiteSettings, "announcement">;

export type SwitchSetting = Readonly<{ name: SwitchSettingName; label: string; description: string }>;

export type SettingGroupProps = Readonly<{
  title: string;
  settings: readonly SwitchSetting[];
  control: Control<SiteSettings>;
  children?: ReactNode;
}>;

export type SettingsFormProps = Readonly<{ settings: SiteSettings }>;
