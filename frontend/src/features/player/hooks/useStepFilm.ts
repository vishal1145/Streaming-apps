"use client";

import { useFilms } from "@/features/catalog";
import { filmBeside } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { usePlayFilm } from "./usePlayFilm";

export function useStepFilm() {
  const { data: films = [] } = useFilms();
  const playFilm = usePlayFilm();

  return function stepFilm(step: -1 | 1) {
    const { film } = usePlayer.getState();
    const beside = film && filmBeside(films, film, step);
    if (beside) playFilm(beside);
  };
}
