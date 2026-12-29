import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { SearchIcon } from "@/shared/components/icons/commonIcons";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { JumpResults } from "./JumpResults";
import { useJumpTargets } from "./useJumpTargets";

const _FOCUS_KEY = "/";

export function JumpSearch() {
  const [searchText, setSearchText] = useState("");
  const searchBox = useRef<HTMLInputElement>(null);
  const targets = useJumpTargets(searchText);
  const navigate = useNavigate();

  useKeyPress(function focusSearch(key, event) {
    if (key !== _FOCUS_KEY) return;
    event.preventDefault();
    searchBox.current?.focus();
  });

  function jumpTo(path: string) {
    setSearchText("");
    searchBox.current?.blur();
    void navigate(path);
  }

  function readKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setSearchText("");
    if (event.key === "Enter" && targets[0]) jumpTo(targets[0].path);
  }

  return (
    <div role="search" className="relative">
      <label className="flex h-11 items-center gap-2.5 rounded-full bg-tile px-4 text-soft focus-within:outline-2 focus-within:outline-strong">
        <SearchIcon className="size-4.5 shrink-0" />
        <span className="sr-only">Jump to a title or a page</span>
        <input
          ref={searchBox}
          value={searchText}
          autoComplete="off"
          placeholder="Jump to a title or a page"
          onChange={(event) => setSearchText(event.target.value)}
          onKeyDown={readKeys}
          className="min-w-0 flex-1 bg-transparent text-strong outline-none placeholder:text-soft"
        />
        <kbd className="hidden rounded-md border border-line px-1.5 font-mono text-xs md:inline">/</kbd>
      </label>
      {searchText.trim().length > 0 ? <JumpResults searchText={searchText} targets={targets} onJump={jumpTo} /> : null}
    </div>
  );
}
