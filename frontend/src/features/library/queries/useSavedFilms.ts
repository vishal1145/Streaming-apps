"use client";

import { useQuery } from "@tanstack/react-query";
import { useFilms } from "@/features/catalog";
import { fetchSavedIds } from "../api/libraryApi";
import { useViewerId } from "../hooks/useViewerId";
import { savedKeyOf } from "../lib/libraryKeys";

export function useSavedFilms() {
  const { viewerId, isSignedIn } = useViewerId();
  const { data: films = [] } = useFilms();
  const { data: savedIds = [] } = useQuery({
    queryKey: savedKeyOf(viewerId),
    queryFn: fetchSavedIds,
    enabled: isSignedIn,
  });

  return films.filter((film) => savedIds.includes(film.id));
}
