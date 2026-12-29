import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { CommentDesk } from "../components/CommentDesk";
import { useComments } from "../queries/useComments";

export function CommentsPage() {
  const commentsQuery = useComments();

  return <QueryStateView query={commentsQuery}>{(comments) => <CommentDesk comments={comments} />}</QueryStateView>;
}
