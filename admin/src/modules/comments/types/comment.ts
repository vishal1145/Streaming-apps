import type { BodyOf, DataOf } from "@/core/http";

export type ViewerComment = DataOf<"/admin/comments">[number];

export type ReportReason = ViewerComment["reports"][number];

export type CommentQueue = "reported" | "all" | "hidden";

export type CommentDecision = BodyOf<"/admin/comments/{commentId}/decision", "post">["decision"];

export type DecisionOnComment = Readonly<{ commentId: string; decision: CommentDecision }>;
