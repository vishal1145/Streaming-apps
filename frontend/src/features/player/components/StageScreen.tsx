"use client";

import type { FilmProps } from "@/features/catalog";
import { useStageVisibility } from "../hooks/useStageVisibility";
import { usePlayer } from "../store/usePlayer";
import { VideoScreen } from "./VideoScreen";

export function StageScreen({ film }: FilmProps) {
  const stageRef = useStageVisibility();
  const togglePlaying = usePlayer((player) => player.togglePlaying);
  const isLightsOff = usePlayer((player) => player.isLightsOff);
  const setLightsOff = usePlayer((player) => player.setLightsOff);

  return (
    <VideoScreen
      ref={stageRef}
      film={film}
      tapLabel="Play or pause"
      onTap={togglePlaying}
      className="aspect-video max-h-[calc(100dvh-300px)] min-h-48 w-full rounded-xl max-sm:max-h-none max-sm:min-h-0"
      corner={
        <button
          type="button"
          aria-pressed={isLightsOff}
          onClick={() => setLightsOff(!isLightsOff)}
          className="h-10 cursor-pointer rounded-full bg-black/60 px-5 font-bold focus-visible:outline-2 focus-visible:outline-accent"
        >
          {isLightsOff ? "Lights on" : "Lights off"}
        </button>
      }
    />
  );
}
