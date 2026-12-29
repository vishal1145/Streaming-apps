export type ReportReason = "Spam" | "Scam or fraud" | "Spoiler" | "Hate or harassment";

export type ViewerComment = Readonly<{
  id: string;
  authorName: string;
  text: string;
  titleId: string;
  titleName: string;
  artworkUrl: string;
  writtenAt: string;
  isHidden: boolean;
  reports: readonly ReportReason[];
}>;

export type CommentQueue = "reported" | "all" | "hidden";

export type CommentDecision = "keep" | "hide" | "restore" | "remove";

export type DecisionOnComment = Readonly<{ commentId: string; decision: CommentDecision }>;
