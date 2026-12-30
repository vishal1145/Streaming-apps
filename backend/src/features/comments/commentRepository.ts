import { database } from "@/core/database";
import type { PageWindow } from "@/shared/types";
import type { NewComment, NewReport } from "./types/comment";

const _COMMENTS_TO_MODERATE = 200;
const _WITH_AUTHOR = { user: { select: { displayName: true } } } as const;

export async function findVisibleComments(titleId: string, window: PageWindow) {
  const where = { titleId, status: "VISIBLE" } as const;
  return Promise.all([
    database.comment.findMany({ ...window, where, orderBy: { createdAt: "desc" }, include: _WITH_AUTHOR }),
    database.comment.count({ where }),
  ]);
}

export async function isTitleLive(titleId: string): Promise<boolean> {
  return (await database.title.count({ where: { id: titleId, status: "LIVE" } })) > 0;
}

export async function createComment(comment: NewComment) {
  return database.comment.create({ data: comment, include: _WITH_AUTHOR });
}

export async function deleteOwnComment(commentId: string, userId: string): Promise<boolean> {
  const { count } = await database.comment.deleteMany({ where: { id: commentId, userId } });
  return count > 0;
}

export async function saveReport({ commentId, reportedById, reason }: NewReport): Promise<void> {
  await database.commentReport.upsert({
    where: { commentId_reportedById: { commentId, reportedById } },
    create: { commentId, reportedById, reason },
    update: { reason },
  });
}

export async function findCommentsToModerate() {
  return database.comment.findMany({
    orderBy: { createdAt: "desc" },
    take: _COMMENTS_TO_MODERATE,
    include: {
      ..._WITH_AUTHOR,
      title: { select: { name: true, backdropPath: true } },
      reports: { where: { status: "OPEN" }, select: { reason: true } },
    },
  });
}

export async function settleComment(
  commentId: string,
  status: "VISIBLE" | "HIDDEN",
  reportStatus: "KEPT" | "REMOVED",
): Promise<void> {
  await database.$transaction([
    database.comment.update({ where: { id: commentId }, data: { status } }),
    database.commentReport.updateMany({ where: { commentId, status: "OPEN" }, data: { status: reportStatus } }),
  ]);
}

export async function findCommentForLog(commentId: string) {
  return database.comment.findUnique({
    where: { id: commentId },
    select: { user: { select: { displayName: true } }, title: { select: { name: true } } },
  });
}

export async function deleteComment(commentId: string): Promise<void> {
  await database.comment.delete({ where: { id: commentId } });
}
