"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPlaces } from "../api/libraryApi";
import { useViewerId } from "../hooks/useViewerId";
import { placesKeyOf } from "../lib/libraryKeys";
import type { Place } from "../types/library";

const _NO_PLACES: readonly Place[] = [];

export function usePlaces() {
  const { viewerId, isSignedIn } = useViewerId();
  const { data: places = _NO_PLACES, isPending } = useQuery({
    queryKey: placesKeyOf(viewerId),
    queryFn: fetchPlaces,
    enabled: isSignedIn,
  });

  function lastPlaceIn(titleId: string): Place | undefined {
    return places.find((place) => place.titleId === titleId);
  }

  return { places, lastPlaceIn, isReady: !isSignedIn || !isPending };
}
