"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toAppError } from "@/core/error-handling";
import { notify } from "@/shared/lib/notify";
import { changeSaved } from "../api/libraryApi";
import { useViewerId } from "../hooks/useViewerId";
import { savedKeyOf } from "../lib/libraryKeys";

export function useChangeSaved() {
  const queryClient = useQueryClient();
  const { viewerId } = useViewerId();

  return useMutation({
    mutationFn: changeSaved,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: savedKeyOf(viewerId) }),
    onError: (error) => notify(toAppError(error).message),
  });
}
