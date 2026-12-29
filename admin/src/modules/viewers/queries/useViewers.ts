import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchViewers, switchBlocked } from "../api/viewersApi";

const _VIEWERS_KEY = ["viewers"] as const;

export function useViewers() {
  return useQuery({ queryKey: _VIEWERS_KEY, queryFn: fetchViewers });
}

export function useSwitchBlocked() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: switchBlocked,
    onSuccess(_reply, viewer) {
      notify.success(`${viewer.name} ${viewer.isBlocked ? "unblocked" : "blocked"}`);
      return queryClient.invalidateQueries({ queryKey: _VIEWERS_KEY });
    },
    onError: (error) => notify.fromError(error),
  });
}
