"use client";

import { useEffect, useEffectEvent } from "react";
import { useFilms } from "@/features/catalog";
import { prepareVideo } from "../engine/preparedVideos";
import { loadPlayerCode } from "../engine/streamPlayer";
import { filmBeside, videoAfter } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { useStartFilm } from "./useStartFilm";

const _AFTER_START_MS = 4000;
const _NEAR_THE_END_SECONDS = 60;

export function usePrepareNext(): void {
  const { data: films = [] } = useFilms();
  const { prepareFromLastPlace } = useStartFilm();
  const videoId = usePlayer((player) => player.video?.id);
  const isShowing = usePlayer((player) => player.hasStarted && player.hasPicture);
  const isNearTheEnd = usePlayer((player) => player.durationSeconds - player.seconds < _NEAR_THE_END_SECONDS);

  const prepareNext = useEffectEvent(function prepareNext() {
    const { film, video } = usePlayer.getState();
    if (film === null || video === null) return;
    const nextEpisode = videoAfter(film, video);
    if (nextEpisode) {
      prepareVideo(nextEpisode.id, 0);
      return;
    }
    const nextFilm = filmBeside(films, film, 1);
    if (nextFilm) prepareFromLastPlace(nextFilm);
  });

  useEffect(() => {
    if (!isShowing) return undefined;
    const timer = setTimeout(prepareNext, _AFTER_START_MS);
    return () => clearTimeout(timer);
  }, [isShowing, videoId, isNearTheEnd]);

  useEffect(() => {
    loadPlayerCode().catch(() => undefined);
  }, []);
}
