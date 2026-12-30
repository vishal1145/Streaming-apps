"use client";

import { MutedIcon, VolumeIcon } from "@/shared/components/icons/playerIcons";
import { toggleMuted } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";
import { PlainControl } from "./PlainControl";

export function MuteButton() {
  const isMuted = usePlayer((player) => player.volume === 0);

  return (
    <PlainControl label={isMuted ? "Turn the sound on" : "Mute"} onClick={toggleMuted}>
      {isMuted ? <MutedIcon /> : <VolumeIcon />}
    </PlainControl>
  );
}
