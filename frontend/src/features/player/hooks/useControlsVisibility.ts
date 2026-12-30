"use client";

import { useEffect, useRef, useState } from "react";
import type { ControlsVisibility } from "../types/controls";

const _HIDE_AFTER_MS = 3000;

export function useControlsVisibility(isHeldOpen: boolean): ControlsVisibility {
  const [isAwake, setIsAwake] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  function hide() {
    clearTimeout(timerRef.current);
    setIsAwake(false);
  }

  function hideLater() {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsAwake(false), _HIDE_AFTER_MS);
  }

  function show() {
    setIsAwake(true);
    hideLater();
  }

  useEffect(() => {
    if (!isHeldOpen) {
      timerRef.current = setTimeout(() => setIsAwake(false), _HIDE_AFTER_MS);
      return () => clearTimeout(timerRef.current);
    }
    return () => setIsAwake(true);
  }, [isHeldOpen]);

  return { isShown: isAwake || isHeldOpen, show, hide };
}
