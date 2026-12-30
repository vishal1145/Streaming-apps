import type { SwitchSetting } from "../types/settings";

export const COMMUNITY_SETTINGS: readonly SwitchSetting[] = [
  { name: "allowsComments", label: "Comments", description: "Signed-in viewers can comment on titles." },
  { name: "allowsLikes", label: "Likes", description: "Signed-in viewers can like titles." },
];

export const SIGN_IN_SETTINGS: readonly SwitchSetting[] = [
  { name: "offersGoogleSignIn", label: "Sign in with Google", description: "One tap for most viewers." },
  {
    name: "offersEmailSignIn",
    label: "Sign in with an emailed code",
    description: "A 6-digit code, no password.",
  },
];

export const ANNOUNCEMENT_SETTINGS: readonly SwitchSetting[] = [
  {
    name: "showsAnnouncement",
    label: "Show a line above the home page",
    description: "Viewers who closed an older line see the new one.",
  },
];

export const QUALITY_SETTINGS: readonly SwitchSetting[] = [
  { name: "makes480p", label: "480p", description: "For slow connections, so a video does not stop." },
  { name: "makes720p", label: "720p", description: "What phones play by default." },
  { name: "makes1080p", label: "1080p", description: "What computers and TVs play by default." },
  { name: "makes4k", label: "4K", description: "About five times the delivery cost of 1080p." },
];
