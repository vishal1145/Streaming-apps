import { api } from "@/core/http";
import type { SiteSettings } from "../types/settings";

export function fetchSettings(): Promise<SiteSettings> {
  return api.get("/admin/settings");
}

export function saveSettings(settings: SiteSettings): Promise<void> {
  return api.put("/admin/settings", { body: settings });
}
