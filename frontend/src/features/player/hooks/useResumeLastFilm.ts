"use client";

import { useEffect, useEffectEvent } from "react";
import { useFilms } from "@/features/catalog";
import { usePlaces } from "@/features/library";
import { showFilm } from "../engine/playerControls";
import { videoToPlay } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";

export function useResumeLastFilm(): void {
  const { data: films } = useFilms();
  const { places, isReady } = usePlaces();

  const showLastFilm = useEffectEvent(function showLastFilm() {
    if (films === undefined || usePlayer.getState().film !== null) return;
    const lastPlace = places.find((place) => !place.isFinished);
    const lastFilm = films.find((film) => film.id === lastPlace?.titleId) ?? films[0];
    const video = lastFilm && videoToPlay(lastFilm, lastPlace);
    if (lastFilm && video) showFilm(lastFilm, video, lastPlace?.positionSeconds);
  });

  useEffect(() => {
    if (films !== undefined && isReady) showLastFilm();
  }, [films, isReady]);
}
