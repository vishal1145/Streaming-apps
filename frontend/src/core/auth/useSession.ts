"use client";

import { useQuery } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
import { api } from "@/core/http";
import type { Session, Viewer } from "./types/session";

const _SESSION_KEY = ["session"] as const;

function _fetchViewer(): Promise<Viewer | null> {
  return api.get("/auth/session");
}

function _replaceViewer(queryClient: QueryClient, viewer: Viewer | null): void {
  void queryClient.cancelQueries({ queryKey: _SESSION_KEY });
  queryClient.setQueryData(_SESSION_KEY, viewer);
}

export function rememberViewer(queryClient: QueryClient, viewer: Viewer): void {
  _replaceViewer(queryClient, viewer);
}

export function forgetViewer(queryClient: QueryClient): void {
  _replaceViewer(queryClient, null);
}

export function useSession(): Session {
  const { data: viewer, isPending } = useQuery({
    queryKey: _SESSION_KEY,
    queryFn: _fetchViewer,
    refetchOnWindowFocus: "always",
  });

  if (isPending) return { status: "checking", viewer: null };
  if (viewer) return { status: "signedIn", viewer };
  return { status: "guest", viewer: null };
}
