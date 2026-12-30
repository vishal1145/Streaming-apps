"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

export function useInertSurroundings(screenRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const surroundings = [...(screenRef.current?.parentElement?.children ?? [])].filter(
      (element) => element !== screenRef.current && !(element instanceof HTMLDialogElement),
    );
    for (const element of surroundings) element.toggleAttribute("inert", true);
    return function giveBackThePage() {
      for (const element of surroundings) element.removeAttribute("inert");
    };
  }, [screenRef]);
}
