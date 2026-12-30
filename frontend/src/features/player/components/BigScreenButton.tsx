"use client";

import { BigScreenIcon } from "@/shared/components/icons/playerIcons";
import { toggleBigScreen } from "../engine/bigScreen";
import { usePlayer } from "../store/usePlayer";
import { PlainControl } from "./PlainControl";

export function BigScreenButton() {
  const isBigScreen = usePlayer((player) => player.isBigScreen);

  return (
    <PlainControl label="Big screen" aria-pressed={isBigScreen} onClick={toggleBigScreen}>
      <BigScreenIcon />
    </PlainControl>
  );
}
