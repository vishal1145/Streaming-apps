import { api } from "@/core/http";
import type { DecisionOnComment, ViewerComment } from "../types/comment";

export function fetchComments(): Promise<readonly ViewerComment[]> {
  return api.get("/admin/comments");
}

export function decideOnComment({ commentId, decision }: DecisionOnComment): Promise<void> {
  return api.post("/admin/comments/{commentId}/decision", { path: { commentId }, body: { decision } });
}
