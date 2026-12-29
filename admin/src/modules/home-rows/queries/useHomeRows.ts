import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchHomeRows, saveHomeRows } from "../api/homeRowsApi";

const _HOME_ROWS_KEY = ["home-rows"] as const;

export function useHomeRows() {
  return useQuery({ queryKey: _HOME_ROWS_KEY, queryFn: fetchHomeRows });
}

export function useSaveHomeRows() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveHomeRows,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: _HOME_ROWS_KEY }),
    onError: (error) => notify.fromError(error),
  });
}
