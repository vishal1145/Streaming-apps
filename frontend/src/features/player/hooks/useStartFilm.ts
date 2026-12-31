"use client";

import { useSession } from "@/core/auth";
import type { Film } from "@/features/catalog";
import { usePlaces } from "@/features/library";
import { startFilm } from "../engine/playerControls";
import { prepareVideo } from "../engine/preparedVideos";
import { canWatch, videoToPlay } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { StartingPoint } from "../types/player";

export function useStartFilm() {
  const { status } = useSession();
  const { lastPlaceIn, isReady } = usePlaces();

  function startingPointOf(film: Film): StartingPoint | null {
    const { film: loadedFilm, video: loadedVideo, seconds } = usePlayer.getState();
    if (loadedFilm?.id === film.id && loadedVideo !== null && loadedVideo.kind !== "TRAILER") {
      return { video: loadedVideo, startAtSeconds: seconds };
    }
    const video = videoToPlay(film, lastPlaceIn(film.id));
    return video ? { video } : null;
  }

  function startFromLastPlace(film: Film): void {
    const start = startingPointOf(film);
    if (start !== null) void startFilm(film, start.video, start.startAtSeconds);
  }

  function prepareFromLastPlace(film: Film): void {
    const { film: loadedFilm, hasStarted } = usePlayer.getState();
    if (!isReady || (hasStarted && loadedFilm?.id === film.id)) return;
    const start = startingPointOf(film);
    if (start !== null && canWatch(start.video, status)) prepareVideo(start.video.id, start.startAtSeconds);
  }

  return { startFromLastPlace, prepareFromLastPlace, isReady };
}
