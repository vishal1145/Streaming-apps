import type { CommentQueue, ReportReason, ViewerComment } from "../types/comment";

const _BELONGS: Record<CommentQueue, (comment: ViewerComment) => boolean> = {
  reported: (comment) => !comment.isHidden && comment.reports.length > 0,
  all: (comment) => !comment.isHidden,
  hidden: (comment) => comment.isHidden,
};

export function commentsIn(queue: CommentQueue, comments: readonly ViewerComment[]): ViewerComment[] {
  return comments.filter(_BELONGS[queue]);
}

export function reasonsText(reports: readonly ReportReason[]): string {
  return [...new Set(reports)]
    .map((reason) => `${reason} ×${reports.filter((report) => report === reason).length}`)
    .join(", ");
}
