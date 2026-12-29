import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { decideOnComment, fetchComments } from "../api/commentsApi";
import { commentsIn } from "../lib/commentQueues";
import type { CommentDecision } from "../types/comment";

const _COMMENTS_KEY = ["comments"] as const;

const _DONE_TEXT: Record<CommentDecision, string> = {
  keep: "Comment kept, reports cleared",
  hide: "Comment hidden from viewers",
  restore: "Comment restored",
  remove: "Comment removed",
};

export function useComments() {
  return useQuery({ queryKey: _COMMENTS_KEY, queryFn: fetchComments });
}

export function useReportedCount(): number {
  const { data: comments = [] } = useComments();
  return commentsIn("reported", comments).length;
}

export function useDecideOnComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: decideOnComment,
    onSuccess(_reply, { decision }) {
      notify.success(_DONE_TEXT[decision]);
      return queryClient.invalidateQueries({ queryKey: _COMMENTS_KEY });
    },
    onError: (error) => notify.fromError(error),
  });
}
