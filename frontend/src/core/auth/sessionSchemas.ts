import * as zod from "zod";

export const VIEWER_SCHEMA = zod.object({
  id: zod.string().min(1),
  email: zod.email(),
  displayName: zod.string(),
  avatarUrl: zod.url().nullable(),
});

export const SESSION_REPLY_SCHEMA = zod.object({
  user: VIEWER_SCHEMA.nullable(),
});
