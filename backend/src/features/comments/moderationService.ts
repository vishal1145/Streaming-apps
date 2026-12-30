import { notFound } from "@/core/error-handling";
import { artworkAddress } from "@/core/storage";
import { recordChange } from "@/features/audit-log";
import * as commentRepository from "./commentRepository";
import { REPORT_REASONS } from "./commentSchemas";
import type { CommentDecision } from "./types/comment";

const _ACTION_BY_DECISION: Readonly<Record<CommentDecision, string>> = {
  keep: "kept a comment by",
  hide: "hid a comment by",
  restore: "restored a comment by",
  remove: "removed a comment by",
};

export async function listComments() {
  const comments = await commentRepository.findCommentsToModerate();
  return comments.map(({ id, body, titleId, createdAt, status, user, title, reports }) => ({
    id,
    body,
    titleId,
    createdAt,
    authorName: user.displayName,
    titleName: title.name,
    backdropUrl: artworkAddress(title.backdropPath),
    isHidden: status === "HIDDEN",
    reports: REPORT_REASONS.flatMap((reason) => reports.filter((report) => report.reason === reason).map(() => reason)),
  }));
}

async function _apply(commentId: string, decision: CommentDecision): Promise<void> {
  if (decision === "remove") return commentRepository.deleteComment(commentId);
  if (decision === "hide") return commentRepository.settleComment(commentId, "HIDDEN", "REMOVED");
  return commentRepository.settleComment(commentId, "VISIBLE", "KEPT");
}

export async function decideOnComment(commentId: string, decision: CommentDecision, actorId: string): Promise<void> {
  const comment = await commentRepository.findCommentForLog(commentId);
  if (comment === null) throw notFound("That comment");
  await _apply(commentId, decision);
  await recordChange({
    actorId,
    action: _ACTION_BY_DECISION[decision],
    subjectKind: "comment",
    subjectId: commentId,
    summary: `${comment.user.displayName} on ${comment.title.name}`,
  });
}
