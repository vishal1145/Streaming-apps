import type { CommentDecision, ViewerComment } from "./comment";

export type FocusedCommentProps = Readonly<{
  comment: ViewerComment;
  position: number;
  queueLength: number;
  onDecide: (decision: CommentDecision) => void;
  onNext: () => void;
}>;

export type CommentListProps = Readonly<{
  comments: readonly ViewerComment[];
  focusedId: string | undefined;
  onFocus: (commentId: string) => void;
}>;
