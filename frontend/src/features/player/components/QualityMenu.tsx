"use client";

import { useEffect, useRef } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { CheckIcon } from "@/shared/components/icons/commonIcons";
import { SettingsIcon } from "@/shared/components/icons/playerIcons";
import { classNames } from "@/shared/lib/classNames";
import { chooseQuality } from "../engine/playerControls";
import { useQualityChoices } from "../hooks/useQualityChoices";
import { usePlayer } from "../store/usePlayer";
import type { QualityMenuProps } from "../types/controls";
import { PlainControl } from "./PlainControl";

const _STEP_BY_KEY: Readonly<Record<string, number>> = { ArrowUp: -1, ArrowDown: 1 };
const _CHOICE_SELECTOR = "[role=menuitemradio]";

export function QualityMenu({ isOpen, onOpenChange }: QualityMenuProps) {
  const choices = useQualityChoices();
  const chosenLevel = usePlayer((player) => player.chosenLevel);
  const menuRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) menuRef.current?.querySelector<HTMLElement>("[aria-checked=true]")?.focus();
  }, [isOpen]);

  if (choices.length === 0) return null;

  function closeAndReturn() {
    openerRef.current?.querySelector("button")?.focus();
    onOpenChange(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = _STEP_BY_KEY[event.key];
    if (event.key !== "Escape" && step === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    if (step === undefined) {
      closeAndReturn();
      return;
    }
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>(_CHOICE_SELECTOR)];
    const position = items.findIndex((item) => item === document.activeElement);
    items.at((position + step) % items.length)?.focus();
  }

  function handleBlur({ relatedTarget, currentTarget }: FocusEvent<HTMLDivElement>) {
    if (relatedTarget !== null && !currentTarget.contains(relatedTarget)) onOpenChange(false);
  }

  function choose(level: number) {
    chooseQuality(level);
    closeAndReturn();
  }

  return (
    <div className="relative" onBlur={handleBlur}>
      <div ref={openerRef}>
        <PlainControl label="Quality" aria-haspopup="menu" aria-expanded={isOpen} onClick={() => onOpenChange(!isOpen)}>
          <SettingsIcon />
        </PlainControl>
      </div>
      {isOpen ? (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Quality"
          onKeyDown={handleKeyDown}
          className="absolute right-0 bottom-full z-50 mb-8 max-h-[60dvh] min-w-44 overflow-y-auto rounded-xl bg-raised p-1.5 shadow-2xl"
        >
          {choices.map(({ level, label }) => (
            <button
              key={level}
              type="button"
              role="menuitemradio"
              aria-checked={level === chosenLevel}
              onClick={() => choose(level)}
              className="flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-sm font-semibold hover:bg-tile focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <CheckIcon className={classNames("size-4", level !== chosenLevel && "invisible")} />
              {label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
