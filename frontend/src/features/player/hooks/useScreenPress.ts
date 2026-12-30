"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { leaveBigScreen } from "../engine/bigScreen";
import { togglePlaying } from "../engine/playerControls";
import type { ScreenPressOptions } from "../types/controls";

const _SECOND_CLICK_WITHIN_MS = 220;
const _BY_KEYBOARD = 0;
const _FIRST_CLICK = 1;

export function useScreenPress({ isMenuOpen, closeMenu, onTap }: ScreenPressOptions) {
  const isTouchRef = useRef(false);
  const isLeavingMenuRef = useRef(false);
  const waitingClickRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => clearTimeout(waitingClickRef.current ?? undefined), []);

  function handlePointerDown(event: PointerEvent) {
    isTouchRef.current = event.pointerType === "touch";
    isLeavingMenuRef.current = isMenuOpen;
  }

  function toggleUnlessClickedAgain() {
    waitingClickRef.current = setTimeout(() => {
      waitingClickRef.current = null;
      togglePlaying();
    }, _SECOND_CLICK_WITHIN_MS);
  }

  function leaveWithPlaybackUnchanged() {
    if (waitingClickRef.current === null) togglePlaying();
    leaveBigScreen();
  }

  function handleClick({ detail }: MouseEvent) {
    const wasLeavingMenu = isLeavingMenuRef.current;
    isLeavingMenuRef.current = false;
    if (detail === _BY_KEYBOARD) togglePlaying();
    else if (wasLeavingMenu) closeMenu();
    else if (isTouchRef.current) onTap();
    else if (detail === _FIRST_CLICK) toggleUnlessClickedAgain();
    else leaveWithPlaybackUnchanged();
  }

  return { onPointerDown: handlePointerDown, onClick: handleClick };
}
