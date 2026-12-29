"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "../store/usePlayer";

const _COUNTS_AS_VISIBLE = 0.25;

export function useStageVisibility() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (stage === null) return undefined;
    const { setStageVisible, setLightsOff } = usePlayer.getState();
    setStageVisible(true);
    const watcher = new IntersectionObserver(([entry]) => setStageVisible(entry?.isIntersecting ?? true), {
      threshold: _COUNTS_AS_VISIBLE,
    });
    watcher.observe(stage);
    return function leaveStage() {
      watcher.disconnect();
      setStageVisible(false);
      setLightsOff(false);
    };
  }, []);

  return stageRef;
}
