"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPlaces } from "../api/libraryApi";
import { useViewerId } from "../hooks/useViewerId";
import { placesKeyOf } from "../lib/libraryKeys";
import type { PlaceByFilm } from "../types/library";

const _NO_PLACES: PlaceByFilm = {};

export function usePlaces() {
  const { viewerId, isSignedIn } = useViewerId();
  const { data: places = _NO_PLACES, isPending } = useQuery({
    queryKey: placesKeyOf(viewerId),
    queryFn: fetchPlaces,
    enabled: isSignedIn,
  });

  return { places, isReady: !isSignedIn || !isPending };
}
