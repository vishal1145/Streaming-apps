"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";

export function usePointerTravel(onTravel: () => void) {
  const lastSpotRef = useRef("");

  return function readTravel({ pointerType, clientX, clientY }: PointerEvent) {
    const spot = `${clientX},${clientY}`;
    const hasMoved = spot !== lastSpotRef.current;
    lastSpotRef.current = spot;
    if (hasMoved && pointerType !== "touch") onTravel();
  };
}
