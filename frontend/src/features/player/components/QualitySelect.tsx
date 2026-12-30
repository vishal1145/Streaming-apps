"use client";

import { chooseQuality } from "../engine/playerControls";
import { AUTOMATIC_LEVEL, usePlayer } from "../store/usePlayer";

export function QualitySelect() {
  const qualities = usePlayer((player) => player.qualities);
  const chosenLevel = usePlayer((player) => player.chosenLevel);
  const playingLevel = usePlayer((player) => player.playingLevel);
  if (qualities.length === 0) return null;
  const playing = qualities.find((quality) => quality.level === playingLevel);

  return (
    <select
      aria-label="Quality"
      value={chosenLevel}
      onChange={(event) => chooseQuality(Number(event.target.value))}
      className="h-9 rounded-lg bg-tile px-2 text-sm focus-visible:outline-2 focus-visible:outline-accent"
    >
      <option value={AUTOMATIC_LEVEL}>{playing ? `Auto (${playing.label})` : "Auto"}</option>
      {qualities.map((quality) => (
        <option key={quality.level} value={quality.level}>
          {quality.label}
        </option>
      ))}
    </select>
  );
}
