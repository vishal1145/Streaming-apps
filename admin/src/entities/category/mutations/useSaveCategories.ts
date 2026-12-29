import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { saveCategories } from "../api/categoriesApi";
import { CATEGORY_KEYS } from "../queries/useCategories";

export function useSaveCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveCategories,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CATEGORY_KEYS.all }),
    onError: (error) => notify.fromError(error),
  });
}
