import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { pauseUpload, removeUpload, retryUpload, startUploads } from "../api/uploadsApi";
import { UPLOAD_KEYS } from "../queries/useUploads";

export function useUploadActions() {
  const queryClient = useQueryClient();

  const afterChange = {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: UPLOAD_KEYS.all }),
    onError: (error: Error) => notify.fromError(error),
  };

  return {
    start: useMutation({ mutationFn: startUploads, ...afterChange }),
    pause: useMutation({ mutationFn: pauseUpload, ...afterChange }),
    retry: useMutation({ mutationFn: retryUpload, ...afterChange }),
    remove: useMutation({ mutationFn: removeUpload, ...afterChange }),
  };
}
