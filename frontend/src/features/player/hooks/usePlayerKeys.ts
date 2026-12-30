"use client";

import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { toggleBigScreen } from "../engine/bigScreen";
import { changeVolumeBy, toggleMuted, togglePlaying } from "../engine/playerControls";
import { activePlace } from "../lib/playback";
import { belongsToControl } from "../lib/playerKeys";
import { usePlayer } from "../store/usePlayer";
import type { KeyActions } from "../types/controls";

const _VOLUME_STEP = 5;

const _VOLUME_KEYS: KeyActions = {
  arrowup: () => changeVolumeBy(_VOLUME_STEP),
  arrowdown: () => changeVolumeBy(-_VOLUME_STEP),
};

const _SWITCH_KEYS: KeyActions = {
  " ": togglePlaying,
  k: togglePlaying,
  m: toggleMuted,
  f: toggleBigScreen,
};

export function usePlayerKeys(): void {
  useKeyPress(
    function controlPlayer(key, event) {
      const player = usePlayer.getState();
      const place = activePlace(player);
      if (player.film === null || place === null || place === "mini") return;
      if (event.defaultPrevented || belongsToControl(key, event.target)) return;

      const changeSetting = place === "big" ? _VOLUME_KEYS[key] : undefined;
      const flipSwitch = _SWITCH_KEYS[key];
      if (changeSetting === undefined && flipSwitch === undefined) return;
      event.preventDefault();
      changeSetting?.();
      if (!event.repeat) flipSwitch?.();
    },
    { listensOnSliders: true },
  );
}
