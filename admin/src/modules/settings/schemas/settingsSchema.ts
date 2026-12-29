import * as zod from "zod";

const _LONGEST_ANNOUNCEMENT = 120;

export const SITE_SETTINGS_SCHEMA = zod
  .object({
    allowsComments: zod.boolean(),
    allowsLikes: zod.boolean(),
    offersGoogleSignIn: zod.boolean(),
    offersEmailSignIn: zod.boolean(),
    showsAnnouncement: zod.boolean(),
    announcement: zod.string().trim().max(_LONGEST_ANNOUNCEMENT, "Keep it under 120 letters."),
    makes480p: zod.boolean(),
    makes720p: zod.boolean(),
    makes1080p: zod.boolean(),
    makes4k: zod.boolean(),
  })
  .refine((settings) => settings.offersGoogleSignIn || settings.offersEmailSignIn, {
    path: ["offersEmailSignIn"],
    message: "Keep at least one way to sign in.",
  });
