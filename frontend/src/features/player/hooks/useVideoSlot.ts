"use client";

import { useLayoutEffect, useRef } from "react";
import { videoElement } from "../engine/videoElement";
import { activePlace } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { ScreenPlace } from "../types/player";

const _WAITING_ROOM_ID = "video-waiting-room";

function _waitingRoom(): HTMLElement {
  const existing = document.getElementById(_WAITING_ROOM_ID);
  if (existing !== null) return existing;
  const room = document.createElement("div");
  room.id = _WAITING_ROOM_ID;
  room.hidden = true;
  document.body.append(room);
  return room;
}

export function useVideoSlot(place: ScreenPlace) {
  const slotRef = useRef<HTMLDivElement>(null);
  const isActive = usePlayer((player) => activePlace(player) === place);

  useLayoutEffect(() => {
    if (!isActive || slotRef.current === null) return undefined;
    slotRef.current.append(videoElement());
    return function keepVideoAlive() {
      _waitingRoom().append(videoElement());
    };
  }, [isActive]);

  return slotRef;
}
