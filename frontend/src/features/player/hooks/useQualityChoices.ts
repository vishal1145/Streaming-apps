"use client";

import { AUTOMATIC_LEVEL, usePlayer } from "../store/usePlayer";
import type { StreamQuality } from "../types/player";

export function useQualityChoices(): readonly StreamQuality[] {
  const qualities = usePlayer((player) => player.qualities);
  const playingLevel = usePlayer((player) => player.playingLevel);
  if (qualities.length === 0) return [];
  const playing = qualities.find((quality) => quality.level === playingLevel);
  return [{ level: AUTOMATIC_LEVEL, label: playing ? `Auto (${playing.label})` : "Auto" }, ...qualities];
}
