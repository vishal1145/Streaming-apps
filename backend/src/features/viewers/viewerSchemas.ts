import * as zod from "zod";
import { PAGE_QUERY_SCHEMA } from "@/core/http";

const _LONGEST_SEARCH = 100;

export const VIEWER_PARAMS_SCHEMA = zod.object({ viewerId: zod.uuid() });

export const VIEWERS_QUERY_SCHEMA = PAGE_QUERY_SCHEMA.extend({
  search: zod.string().trim().max(_LONGEST_SEARCH).default(""),
});

export const VIEWER_CHANGE_SCHEMA = zod.object({ isBlocked: zod.boolean() });

export const VIEWER_SCHEMA = zod.object({
  id: zod.string(),
  name: zod.string(),
  email: zod.string(),
  signsInWith: zod.enum(["Google", "Email code"]),
  joinedAt: zod.date(),
  lastSeenAt: zod.date().nullable(),
  watchHours: zod.number(),
  isBlocked: zod.boolean(),
});
