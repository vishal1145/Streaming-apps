"use client";

import { useEffect, useEffectEvent } from "react";
import { useSession } from "@/core/auth";
import { canWatch } from "../lib/playback";
import { useStartFilm } from "../hooks/useStartFilm";
import { usePlayer } from "../store/usePlayer";
import type { FilmAndQueueProps } from "../types/props";
import { FilmDetails } from "./FilmDetails";
import { GateCard } from "./GateCard";
import { MoreLikeThis } from "./MoreLikeThis";
import { PhoneControls } from "./PhoneControls";
import { SceneList } from "./SceneList";
import { StageScreen } from "./StageScreen";

export function FilmStage({ film, films }: FilmAndQueueProps) {
  const { status } = useSession();
  const { startFilm, isReady } = useStartFilm();
  const isAllowed = canWatch(film, status);
  const isThisFilm = usePlayer((player) => player.film?.id === film.id);
  const isTrailer = usePlayer((player) => player.isTrailer);

  const startOnArrival = useEffectEvent(function startOnArrival() {
    const player = usePlayer.getState();
    if (player.film?.id !== film.id || !player.hasStarted) startFilm(film);
  });

  useEffect(() => {
    if (isAllowed && isReady) startOnArrival();
  }, [isAllowed, isReady]);

  if (!isAllowed && !(isThisFilm && isTrailer)) {
    return (
      <div className="flex justify-center py-6">
        <GateCard film={film} />
      </div>
    );
  }

  return (
    <>
      <StageScreen film={film} />
      <PhoneControls film={film} />
      <div className="dimmable">
        <FilmDetails film={film} />
        {isTrailer ? null : <SceneList film={film} />}
        <MoreLikeThis film={film} films={films} />
      </div>
    </>
  );
}
