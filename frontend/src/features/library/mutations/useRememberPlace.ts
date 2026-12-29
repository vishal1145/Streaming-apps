"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rememberPlace } from "../api/libraryApi";
import { useViewerId } from "../hooks/useViewerId";
import { placesKeyOf } from "../lib/libraryKeys";

export function useRememberPlace() {
  const queryClient = useQueryClient();
  const { viewerId } = useViewerId();

  return useMutation({
    mutationFn: rememberPlace,
    onSuccess: (places) => queryClient.setQueryData(placesKeyOf(viewerId), places),
  });
}
