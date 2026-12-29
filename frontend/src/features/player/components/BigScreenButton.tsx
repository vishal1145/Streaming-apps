"use client";

import { BigScreenIcon } from "@/shared/components/icons/playerIcons";
import { usePlayer } from "../store/usePlayer";
import { PlainControl } from "./PlainControl";

export function BigScreenButton() {
  const isBigScreen = usePlayer((player) => player.isBigScreen);
  const setBigScreen = usePlayer((player) => player.setBigScreen);

  return (
    <PlainControl label="Big screen" aria-pressed={isBigScreen} onClick={() => setBigScreen(!isBigScreen)}>
      <BigScreenIcon />
    </PlainControl>
  );
}
