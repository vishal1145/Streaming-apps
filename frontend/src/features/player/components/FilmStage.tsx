"use client";

import { useEffect, useEffectEvent } from "react";
import { useSession } from "@/core/auth";
import { mainVideosOf } from "@/features/catalog";
import { useStartFilm } from "../hooks/useStartFilm";
import { canWatch } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { FilmAndQueueProps } from "../types/props";
import { EpisodeList } from "./EpisodeList";
import { FilmDetails } from "./FilmDetails";
import { GateCard } from "./GateCard";
import { MoreLikeThis } from "./MoreLikeThis";
import { PhoneControls } from "./PhoneControls";
import { SceneList } from "./SceneList";
import { StageScreen } from "./StageScreen";

export function FilmStage({ film, films }: FilmAndQueueProps) {
  const { status } = useSession();
  const { startFromLastPlace, isReady } = useStartFilm();
  const [firstVideo] = mainVideosOf(film);
  const isAllowed = firstVideo !== undefined && canWatch(firstVideo, status);
  const isPlayingTrailer = usePlayer((player) => player.film?.id === film.id && player.video?.kind === "TRAILER");

  const isBigScreen = usePlayer((player) => player.isBigScreen);

  const startOnArrival = useEffectEvent(function startOnArrival() {
    const player = usePlayer.getState();
    if (player.film?.id !== film.id || !player.hasStarted) startFromLastPlace(film);
  });

  useEffect(() => {
    if (isAllowed && isReady) startOnArrival();
  }, [isAllowed, isReady]);

  if (!isAllowed && !isPlayingTrailer) {
    return (
      <div className="flex justify-center py-6">
        <GateCard film={film} />
      </div>
    );
  }

  return (
    <>
      <StageScreen film={film} />
      {isBigScreen ? null : <PhoneControls film={film} />}
      <div className="dimmable">
        <FilmDetails film={film} />
        {isAllowed ? <EpisodeList film={film} /> : null}
        <SceneList film={film} />
        <MoreLikeThis film={film} films={films} />
      </div>
    </>
  );
}
