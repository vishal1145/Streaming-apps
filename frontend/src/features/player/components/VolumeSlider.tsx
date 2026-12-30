"use client";

import { setVolume } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";

const _LOUDEST = 100;

export function VolumeSlider() {
  const volume = usePlayer((player) => player.volume);

  return (
    <input
      type="range"
      aria-label="Volume"
      min={0}
      max={_LOUDEST}
      value={volume}
      onChange={(event) => setVolume(Number(event.target.value))}
      className="w-20 cursor-pointer accent-strong"
    />
  );
}
