"use client";

import { PauseIcon, PlayIcon } from "@/shared/components/icons/commonIcons";
import { usePlayer } from "../store/usePlayer";

export function PlayButton() {
  const isPlaying = usePlayer((player) => player.isPlaying);
  const togglePlaying = usePlayer((player) => player.togglePlaying);

  return (
    <button
      type="button"
      aria-label={isPlaying ? "Pause" : "Play"}
      onClick={togglePlaying}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-strong text-inverse transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {isPlaying ? <PauseIcon /> : <PlayIcon />}
    </button>
  );
}
