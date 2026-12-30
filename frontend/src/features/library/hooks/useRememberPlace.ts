"use client";

import { useQueryClient } from "@tanstack/react-query";
import { placesKeyOf } from "../lib/libraryKeys";
import type { Place } from "../types/library";
import { useViewerId } from "./useViewerId";

export function useRememberPlace() {
  const queryClient = useQueryClient();
  const { viewerId, isSignedIn } = useViewerId();

  return function rememberPlace(place: Place): void {
    if (!isSignedIn) return;
    queryClient.setQueryData<readonly Place[]>(placesKeyOf(viewerId), (places = []) => [
      place,
      ...places.filter((known) => known.videoId !== place.videoId),
    ]);
  };
}
