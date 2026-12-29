"use client";

import type { Film } from "@/features/catalog";
import { hasUnfinishedPlace, usePlaces } from "@/features/library";
import { usePlayer } from "../store/usePlayer";

export function useStartFilm() {
  const { places, isReady } = usePlaces();
  const start = usePlayer((player) => player.start);

  function startFilm(film: Film) {
    const current = usePlayer.getState();
    if (current.film?.id === film.id && !current.isTrailer) {
      start(film, { seconds: current.seconds });
      return;
    }
    const place = places[film.id];
    start(film, { seconds: hasUnfinishedPlace(film, place) ? place : 0 });
  }

  return { startFilm, isReady };
}
