import { accessDenied, notFound } from "@/core/error-handling";
import { readSettings } from "@/features/settings";
import { buildPage, pageWindow } from "@/shared/lib";
import type { PageRequest } from "@/shared/types";
import * as commentRepository from "./commentRepository";
import type { NewComment, NewReport } from "./types/comment";
import type { FoundComment } from "./types/found";

function _describe({ id, body, createdAt, userId, user }: FoundComment, readerId: string | null) {
  return { id, body, createdAt, authorName: user.displayName, isMine: userId === readerId };
}

export async function listComments(titleId: string, readerId: string | null, request: PageRequest) {
  const [comments, totalItems] = await commentRepository.findVisibleComments(titleId, pageWindow(request));
  return buildPage(
    comments.map((comment) => _describe(comment, readerId)),
    totalItems,
    request,
  );
}

export async function addComment(comment: NewComment) {
  const { allowsComments } = await readSettings();
  if (!allowsComments) throw accessDenied();
  if (!(await commentRepository.isTitleLive(comment.titleId))) throw notFound("That title");
  return _describe(await commentRepository.createComment(comment), comment.userId);
}

export async function removeOwnComment(commentId: string, userId: string): Promise<void> {
  const wasRemoved = await commentRepository.deleteOwnComment(commentId, userId);
  if (!wasRemoved) throw notFound("That comment");
}

export async function reportComment(report: NewReport): Promise<void> {
  await commentRepository.saveReport(report);
}
