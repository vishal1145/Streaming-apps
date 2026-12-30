"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { usePlayer } from "../store/usePlayer";

const _COUNTS_AS_VISIBLE = 0.25;

export function useStageVisibility(stageRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const stage = stageRef.current;
    if (stage === null) return undefined;
    usePlayer.setState({ isStageVisible: true });
    const watcher = new IntersectionObserver(
      ([entry]) => usePlayer.setState({ isStageVisible: entry?.isIntersecting ?? true }),
      { threshold: _COUNTS_AS_VISIBLE },
    );
    watcher.observe(stage);
    return function leaveStage() {
      watcher.disconnect();
      usePlayer.setState({ isStageVisible: false, isLightsOff: false });
    };
  }, [stageRef]);
}
