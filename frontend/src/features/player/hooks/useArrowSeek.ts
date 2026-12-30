"use client";

import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { jumpBy } from "../engine/playerControls";
import { arrowStep } from "../lib/arrowStep";
import { usePlayer } from "../store/usePlayer";

export function useArrowSeek(): void {
  useKeyPress(function seekWithArrows(key, event) {
    const step = arrowStep(key);
    if (step === null || !usePlayer.getState().hasStarted) return;
    event.preventDefault();
    jumpBy(step);
  });
}
