"use client";

import { useRef } from "react";
import type { FilmProps } from "@/features/catalog";
import { togglePlaying } from "../engine/playerControls";
import { useStageVisibility } from "../hooks/useStageVisibility";
import { usePlayer } from "../store/usePlayer";
import { VideoScreen } from "./VideoScreen";

export function StageScreen({ film }: FilmProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const isLightsOff = usePlayer((player) => player.isLightsOff);
  useStageVisibility(stageRef);

  return (
    <VideoScreen
      ref={stageRef}
      film={film}
      place="stage"
      tapLabel="Play or pause"
      onTap={togglePlaying}
      className="aspect-video max-h-[calc(100dvh-300px)] min-h-48 w-full rounded-xl max-sm:max-h-none max-sm:min-h-0"
      corner={
        <button
          type="button"
          aria-pressed={isLightsOff}
          onClick={() => usePlayer.setState({ isLightsOff: !isLightsOff })}
          className="h-10 cursor-pointer rounded-full bg-black/60 px-5 font-bold focus-visible:outline-2 focus-visible:outline-accent"
        >
          {isLightsOff ? "Lights on" : "Lights off"}
        </button>
      }
    />
  );
}
