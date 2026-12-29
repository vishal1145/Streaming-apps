"use client";

import { useEffect, useEffectEvent } from "react";
import { useSession } from "@/core/auth";
import { useRememberPlace } from "@/features/library";
import { notify } from "@/shared/lib/notify";
import { canWatch, totalSeconds } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { useTitleGate } from "../store/useTitleGate";
import { useStepFilm } from "./useStepFilm";

const _ONE_SECOND_MS = 1000;
const _REMEMBER_EVERY_SECONDS = 10;

export function usePlaybackClock(): void {
  const { status } = useSession();
  const { mutate: rememberPlace } = useRememberPlace();
  const openGate = useTitleGate((gate) => gate.open);
  const stepFilm = useStepFilm();
  const film = usePlayer((player) => player.film);
  const isTrailer = usePlayer((player) => player.isTrailer);
  const isPlaying = usePlayer((player) => player.isPlaying);

  const rememberWhereWeAre = useEffectEvent(function rememberWhereWeAre() {
    const player = usePlayer.getState();
    if (status !== "signedIn" || player.film === null || player.isTrailer) return;
    rememberPlace({ filmId: player.film.id, seconds: player.seconds });
  });

  const finishFilm = useEffectEvent(function finishFilm() {
    if (film === null) return;
    if (status === "signedIn") {
      rememberPlace({ filmId: film.id, seconds: film.runtimeSeconds });
      stepFilm(1);
      return;
    }
    usePlayer.getState().stop();
    if (isTrailer) openGate(film);
    else notify(`${film.name} finished`);
  });

  const moveOneSecond = useEffectEvent(function moveOneSecond() {
    const player = usePlayer.getState();
    if (player.film === null) return;
    const nextSecond = player.seconds + 1;
    if (nextSecond >= totalSeconds(player.film, player.isTrailer)) {
      finishFilm();
      return;
    }
    player.jumpTo(nextSecond);
    if (nextSecond % _REMEMBER_EVERY_SECONDS === 0) rememberWhereWeAre();
  });

  useEffect(() => {
    if (!isPlaying) return undefined;
    const clock = setInterval(moveOneSecond, _ONE_SECOND_MS);
    return function pauseClock() {
      clearInterval(clock);
      rememberWhereWeAre();
    };
  }, [isPlaying]);

  useEffect(() => {
    if (film !== null && !isTrailer && !canWatch(film, status)) usePlayer.getState().stop();
  }, [film, isTrailer, status]);
}
