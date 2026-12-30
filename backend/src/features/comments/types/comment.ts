import type * as zod from "zod";
import type { DECISION_BODY_SCHEMA } from "../commentSchemas";

export type CommentDecision = zod.output<typeof DECISION_BODY_SCHEMA>["decision"];

export type NewComment = Readonly<{ userId: string; titleId: string; body: string }>;

export type NewReport = Readonly<{ commentId: string; reportedById: string; reason: string }>;
