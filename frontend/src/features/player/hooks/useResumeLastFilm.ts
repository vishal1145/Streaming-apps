"use client";

import { useEffect } from "react";
import { useFilms } from "@/features/catalog";
import { usePlaces } from "@/features/library";
import { usePlayer } from "../store/usePlayer";

export function useResumeLastFilm(): void {
  const { data: films } = useFilms();
  const { places, isReady } = usePlaces();

  useEffect(() => {
    if (films === undefined || !isReady || usePlayer.getState().film !== null) return;
    const lastFilm = films.find((film) => places[film.id] !== undefined) ?? films[0];
    if (lastFilm) usePlayer.getState().start(lastFilm, { seconds: places[lastFilm.id], isPaused: true });
  }, [films, places, isReady]);
}
