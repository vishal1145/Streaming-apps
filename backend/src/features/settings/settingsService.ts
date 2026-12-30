import { recordChange } from "@/features/audit-log";
import type { QUALITY_HEIGHTS } from "@/shared/constants";
import * as settingsRepository from "./settingsRepository";
import { SITE_SETTINGS_SCHEMA } from "./settingsSchemas";
import type { SiteSettings } from "./types/settings";

export async function readSettings(): Promise<SiteSettings> {
  return SITE_SETTINGS_SCHEMA.parse(await settingsRepository.findSavedSettings());
}

export async function changeSettings(settings: SiteSettings, actorId: string): Promise<void> {
  await settingsRepository.saveSettings(settings);
  await recordChange({ actorId, action: "changed", subjectKind: "settings", summary: "the site settings" });
}

export async function readWantedQualities(): Promise<(typeof QUALITY_HEIGHTS)[number][]> {
  const { makes480p, makes720p, makes1080p, makes4k } = await readSettings();
  const choices = [
    { height: 480 as const, isWanted: makes480p },
    { height: 720 as const, isWanted: makes720p },
    { height: 1080 as const, isWanted: makes1080p },
    { height: 2160 as const, isWanted: makes4k },
  ];
  return choices.filter((choice) => choice.isWanted).map((choice) => choice.height);
}

export async function readSiteNotice() {
  const { showsAnnouncement, announcement, allowsComments, allowsLikes } = await readSettings();
  const isShown = showsAnnouncement && announcement.length > 0;
  return { announcement: isShown ? announcement : null, allowsComments, allowsLikes };
}
