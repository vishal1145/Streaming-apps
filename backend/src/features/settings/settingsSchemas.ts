import * as zod from "zod";

const _LONGEST_ANNOUNCEMENT = 120;

export const SITE_SETTINGS_SCHEMA = zod
  .object({
    allowsComments: zod.boolean().default(true),
    allowsLikes: zod.boolean().default(true),
    offersGoogleSignIn: zod.boolean().default(true),
    offersEmailSignIn: zod.boolean().default(true),
    showsAnnouncement: zod.boolean().default(false),
    announcement: zod.string().trim().max(_LONGEST_ANNOUNCEMENT).default(""),
    makes480p: zod.boolean().default(true),
    makes720p: zod.boolean().default(true),
    makes1080p: zod.boolean().default(true),
    makes4k: zod.boolean().default(false),
  })
  .refine((settings) => settings.offersGoogleSignIn || settings.offersEmailSignIn, {
    path: ["offersEmailSignIn"],
    message: "Keep at least one way to sign in.",
  })
  .refine((settings) => settings.makes480p || settings.makes720p || settings.makes1080p || settings.makes4k, {
    path: ["makes480p"],
    message: "Keep at least one video quality.",
  });

export const SITE_NOTICE_SCHEMA = zod.object({
  announcement: zod.string().nullable(),
  allowsComments: zod.boolean(),
  allowsLikes: zod.boolean(),
});
