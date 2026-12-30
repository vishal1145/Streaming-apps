import { api } from "@/core/http";
import type { Viewer, ViewerPage, ViewerSearch } from "../types/viewer";

const _VIEWERS_PER_PAGE = 20;

export function fetchViewers({ search, page }: ViewerSearch): Promise<ViewerPage> {
  return api.getPage("/admin/viewers", { query: { search, page, pageSize: _VIEWERS_PER_PAGE } });
}

export function switchBlocked({ id, isBlocked }: Viewer): Promise<void> {
  return api.patch("/admin/viewers/{viewerId}", { path: { viewerId: id }, body: { isBlocked: !isBlocked } });
}
