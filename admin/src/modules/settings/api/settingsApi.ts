import { sampleReply } from "@/shared/lib/sampleReply";
import type { SiteSettings } from "../types/settings";

let _settings: SiteSettings = {
  allowsComments: true,
  allowsLikes: true,
  offersGoogleSignIn: true,
  offersEmailSignIn: true,
  showsAnnouncement: true,
  announcement: "New: Salt Road, episode 6, lands this Friday.",
  makes480p: true,
  makes720p: true,
  makes1080p: true,
  makes4k: false,
};

export function fetchSettings(): Promise<SiteSettings> {
  return sampleReply(_settings);
}

export function saveSettings(settings: SiteSettings): Promise<void> {
  _settings = settings;
  return sampleReply(undefined);
}
