"use client";

import { useEffect } from "react";

const _TINT_PROPERTY = "--tint";

export function useFilmTint(color: string | null): void {
  useEffect(() => {
    if (color === null) return undefined;
    const root = document.documentElement;
    root.style.setProperty(_TINT_PROPERTY, color);
    return function restoreDefaultTint() {
      root.style.removeProperty(_TINT_PROPERTY);
    };
  }, [color]);
}
