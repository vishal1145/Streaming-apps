import * as zod from "zod";
import { PAGE_QUERY_SCHEMA } from "@/core/http";

const _LONGEST_COMMENT = 1000;

export const REPORT_REASONS = ["Spam", "Scam or fraud", "Spoiler", "Hate or harassment"] as const;

export const TITLE_PARAMS_SCHEMA = zod.object({ titleId: zod.uuid() });

export const COMMENT_PARAMS_SCHEMA = zod.object({ commentId: zod.uuid() });

export const NEW_COMMENT_SCHEMA = zod.object({
  titleId: zod.uuid(),
  body: zod.string().trim().min(1).max(_LONGEST_COMMENT),
});

export const REPORT_BODY_SCHEMA = zod.object({ reason: zod.enum(REPORT_REASONS) });

export const DECISION_BODY_SCHEMA = zod.object({ decision: zod.enum(["keep", "hide", "restore", "remove"]) });

export const COMMENT_SCHEMA = zod.object({
  id: zod.string(),
  authorName: zod.string(),
  body: zod.string(),
  createdAt: zod.date(),
  isMine: zod.boolean(),
});

export const COMMENTS_QUERY_SCHEMA = PAGE_QUERY_SCHEMA;

export const MODERATION_LIST_SCHEMA = zod.array(
  zod.object({
    id: zod.string(),
    authorName: zod.string(),
    body: zod.string(),
    titleId: zod.string(),
    titleName: zod.string(),
    backdropUrl: zod.string().nullable(),
    createdAt: zod.date(),
    isHidden: zod.boolean(),
    reports: zod.array(zod.enum(REPORT_REASONS)),
  }),
);
