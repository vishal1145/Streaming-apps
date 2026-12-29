"use client";

import { usePlayer } from "../store/usePlayer";
import { PlainControl } from "./PlainControl";

export function SubtitlesButton() {
  const hasSubtitles = usePlayer((player) => player.hasSubtitles);
  const toggleSubtitles = usePlayer((player) => player.toggleSubtitles);

  return (
    <PlainControl label="Subtitles" aria-pressed={hasSubtitles} onClick={toggleSubtitles}>
      <span className="text-sm font-extrabold">CC</span>
    </PlainControl>
  );
}
