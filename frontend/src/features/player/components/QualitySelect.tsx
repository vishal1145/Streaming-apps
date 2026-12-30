"use client";

import { chooseQuality } from "../engine/playerControls";
import { useQualityChoices } from "../hooks/useQualityChoices";
import { usePlayer } from "../store/usePlayer";

export function QualitySelect() {
  const choices = useQualityChoices();
  const chosenLevel = usePlayer((player) => player.chosenLevel);
  if (choices.length === 0) return null;

  return (
    <select
      aria-label="Quality"
      value={chosenLevel}
      onChange={(event) => chooseQuality(Number(event.target.value))}
      className="h-9 rounded-lg bg-tile px-2 text-sm focus-visible:outline-2 focus-visible:outline-accent"
    >
      {choices.map(({ level, label }) => (
        <option key={level} value={level}>
          {label}
        </option>
      ))}
    </select>
  );
}
