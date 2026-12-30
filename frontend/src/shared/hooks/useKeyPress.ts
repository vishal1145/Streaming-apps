"use client";

import { useEffect, useEffectEvent } from "react";
import type { KeyPressOptions } from "@/shared/types";

const _TYPING_FIELDS = "input, textarea, select, dialog";
const _TYPING_FIELDS_WITHOUT_SLIDERS = "input:not([type=range]), textarea, select, dialog";

export function useKeyPress(
  onKey: (key: string, event: KeyboardEvent) => void,
  { listensOnSliders = false }: KeyPressOptions = {},
): void {
  const reactToKey = useEffectEvent(onKey);

  useEffect(() => {
    const typingFields = listensOnSliders ? _TYPING_FIELDS_WITHOUT_SLIDERS : _TYPING_FIELDS;
    function readKey(event: KeyboardEvent) {
      const isTyping = event.target instanceof Element && event.target.closest(typingFields) !== null;
      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;
      reactToKey(event.key.toLowerCase(), event);
    }
    document.addEventListener("keydown", readKey);
    return () => document.removeEventListener("keydown", readKey);
  }, [listensOnSliders]);
}
