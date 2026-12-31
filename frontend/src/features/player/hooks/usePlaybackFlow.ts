"use client";

import { useEffect, useEffectEvent } from "react";
import { useSession } from "@/core/auth";
import { notify } from "@/shared/lib/notify";
import { closePlayer, startFilm } from "../engine/playerControls";
import { canWatch, videoAfter } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { useTitleGate } from "../store/useTitleGate";
import { useArrowSeek } from "./useArrowSeek";
import { usePlaybackBeats } from "./usePlaybackBeats";
import { usePlayerKeys } from "./usePlayerKeys";
import { usePrepareNext } from "./usePrepareNext";
import { useStepFilm } from "./useStepFilm";

export function usePlaybackFlow(): void {
  const { status } = useSession();
  const openGate = useTitleGate((gate) => gate.open);
  const stepFilm = useStepFilm();
  const video = usePlayer((player) => player.video);
  const hasEnded = usePlayer((player) => player.hasEnded);
  usePlaybackBeats();
  useArrowSeek();
  usePlayerKeys();
  usePrepareNext();

  const goOn = useEffectEvent(function goOn() {
    const { film } = usePlayer.getState();
    if (film === null || video === null) return;
    const nextEpisode = videoAfter(film, video);
    if (nextEpisode) {
      void startFilm(film, nextEpisode, 0);
      return;
    }
    if (status === "signedIn") {
      stepFilm(1);
      return;
    }
    closePlayer();
    if (video.kind === "TRAILER") openGate(film);
    else notify(`${film.name} finished`);
  });

  useEffect(() => {
    if (hasEnded) goOn();
  }, [hasEnded]);

  useEffect(() => {
    if (video !== null && !canWatch(video, status)) closePlayer();
  }, [video, status]);

  useEffect(() => closePlayer, []);
}
