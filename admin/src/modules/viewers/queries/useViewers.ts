import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchViewers, switchBlocked } from "../api/viewersApi";
import type { ViewerSearch } from "../types/viewer";

const _VIEWERS = "viewers";

export function useViewers(wanted: ViewerSearch) {
  return useQuery({
    queryKey: [_VIEWERS, wanted],
    queryFn: () => fetchViewers(wanted),
    placeholderData: keepPreviousData,
  });
}

export function useSwitchBlocked() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: switchBlocked,
    onSuccess(_reply, viewer) {
      notify.success(`${viewer.name} ${viewer.isBlocked ? "unblocked" : "blocked"}`);
      return queryClient.invalidateQueries({ queryKey: [_VIEWERS] });
    },
    onError: (error) => notify.fromError(error),
  });
}
