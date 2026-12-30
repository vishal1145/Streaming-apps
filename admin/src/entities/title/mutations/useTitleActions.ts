import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { createTitle, deleteTitle, replaceArtwork, updateTitle } from "../api/titlesApi";
import { TITLE_KEYS } from "../queries/useTitles";

export function useTitleActions() {
  const queryClient = useQueryClient();

  const afterChange = {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TITLE_KEYS.all }),
    onError: (error: Error) => notify.fromError(error),
  };

  return {
    create: useMutation({ mutationFn: createTitle, ...afterChange }),
    update: useMutation({ mutationFn: updateTitle, ...afterChange }),
    changeArtwork: useMutation({ mutationFn: replaceArtwork, ...afterChange }),
    remove: useMutation({ mutationFn: deleteTitle, ...afterChange }),
  };
}
