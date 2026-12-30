import { database } from "@/core/database";
import type { SiteSettings } from "./types/settings";

const _SITE_KEY = "site";

export async function findSavedSettings(): Promise<unknown> {
  const saved = await database.siteSetting.findUnique({ where: { key: _SITE_KEY } });
  return saved?.value ?? {};
}

export async function saveSettings(value: SiteSettings): Promise<void> {
  await database.siteSetting.upsert({
    where: { key: _SITE_KEY },
    create: { key: _SITE_KEY, value },
    update: { value },
  });
}
