"use client";

import { useEffect, useEffectEvent } from "react";

const _TYPING_FIELDS = "input, textarea, select, dialog";

export function useKeyPress(onKey: (key: string, event: KeyboardEvent) => void): void {
  const reactToKey = useEffectEvent(onKey);

  useEffect(() => {
    function readKey(event: KeyboardEvent) {
      const isTyping = event.target instanceof Element && event.target.closest(_TYPING_FIELDS) !== null;
      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;
      reactToKey(event.key.toLowerCase(), event);
    }
    document.addEventListener("keydown", readKey);
    return () => document.removeEventListener("keydown", readKey);
  }, []);
}
