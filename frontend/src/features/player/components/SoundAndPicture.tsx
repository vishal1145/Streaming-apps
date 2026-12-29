"use client";

import { usePlayer } from "../store/usePlayer";
import type { Quality } from "../types/player";

const _QUALITIES: readonly Quality[] = ["Auto", "1080p", "720p", "480p"];
const _LOUDEST = 100;

export function SoundAndPicture() {
  const { quality, volume, setQuality, setVolume } = usePlayer();

  return (
    <>
      <select
        aria-label="Quality"
        value={quality}
        onChange={(event) => setQuality(event.target.value as Quality)}
        className="h-9 rounded-lg bg-tile px-2 text-sm focus-visible:outline-2 focus-visible:outline-accent"
      >
        {_QUALITIES.map((choice) => (
          <option key={choice}>{choice}</option>
        ))}
      </select>
      <input
        type="range"
        aria-label="Volume"
        min={0}
        max={_LOUDEST}
        value={volume}
        onChange={(event) => setVolume(Number(event.target.value))}
        className="w-20 cursor-pointer accent-strong"
      />
    </>
  );
}
