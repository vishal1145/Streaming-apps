"use client";

import type { Film } from "@/features/catalog";
import { usePlaces } from "@/features/library";
import { startFilm } from "../engine/playerControls";
import { videoToPlay } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";

export function useStartFilm() {
  const { lastPlaceIn, isReady } = usePlaces();

  function startFromLastPlace(film: Film): void {
    const { film: loadedFilm, video: loadedVideo, seconds } = usePlayer.getState();
    if (loadedFilm?.id === film.id && loadedVideo !== null && loadedVideo.kind !== "TRAILER") {
      void startFilm(film, loadedVideo, seconds);
      return;
    }
    const video = videoToPlay(film, lastPlaceIn(film.id));
    if (video) void startFilm(film, video);
  }

  return { startFromLastPlace, isReady };
}
