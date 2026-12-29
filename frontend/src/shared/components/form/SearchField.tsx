"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { SearchIcon } from "@/shared/components/icons/commonIcons";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import type { SearchFieldProps } from "@/shared/types";

const _FOCUS_KEY = "/";

export function SearchField({ label, value, onValueChange, onEnter }: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useKeyPress(function focusSearch(key, event) {
    if (key !== _FOCUS_KEY) return;
    event.preventDefault();
    inputRef.current?.focus();
  });

  function readKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") onEnter?.();
    if (event.key === "Escape") onValueChange("");
  }

  return (
    <label className="flex h-10 flex-1 items-center gap-2.5 rounded-full bg-tile px-3 text-soft focus-within:outline-2 focus-within:outline-strong sm:h-12 sm:px-4">
      <SearchIcon className="shrink-0" />
      <span className="sr-only">{label}</span>
      <input
        ref={inputRef}
        id="search-films"
        value={value}
        placeholder={label}
        autoComplete="off"
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={readKeys}
        className="w-full min-w-0 bg-transparent text-ellipsis text-base text-strong outline-none placeholder:text-soft"
      />
    </label>
  );
}
