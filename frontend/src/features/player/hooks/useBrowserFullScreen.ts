"use client";

import { useEffect } from "react";
import { leaveBigScreen } from "../engine/bigScreen";
import { usePlayer } from "../store/usePlayer";

export function useBrowserFullScreen(): void {
  useEffect(() => {
    function followTheBrowser() {
      if (document.fullscreenElement === null && usePlayer.getState().isBigScreen) leaveBigScreen();
    }
    document.addEventListener("fullscreenchange", followTheBrowser);
    return () => document.removeEventListener("fullscreenchange", followTheBrowser);
  }, []);
}
