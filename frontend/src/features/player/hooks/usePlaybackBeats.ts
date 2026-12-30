"use client";

import { useEffect, useEffectEvent } from "react";
import { useRememberPlace } from "@/features/library";
import { sendBeat } from "../api/playbackApi";
import { usePlayer } from "../store/usePlayer";

const _BEAT_EVERY_MS = 10_000;

export function usePlaybackBeats(): void {
  const rememberPlace = useRememberPlace();
  const isPlaying = usePlayer((player) => player.isPlaying);
  const watchSessionId = usePlayer((player) => player.watchSessionId);

  const beat = useEffectEvent(function beat() {
    const { film, video, seconds, durationSeconds, hasEnded } = usePlayer.getState();
    if (watchSessionId === null || film === null || video === null) return;
    const positionSeconds = Math.floor(seconds);
    sendBeat(watchSessionId, positionSeconds).catch(() => undefined);
    if (video.kind === "TRAILER") return;
    rememberPlace({ titleId: film.id, videoId: video.id, positionSeconds, durationSeconds, isFinished: hasEnded });
  });

  useEffect(() => {
    if (!isPlaying || watchSessionId === null) return undefined;
    const clock = setInterval(beat, _BEAT_EVERY_MS);
    return function beatOnceMore() {
      clearInterval(clock);
      beat();
    };
  }, [isPlaying, watchSessionId]);
}
