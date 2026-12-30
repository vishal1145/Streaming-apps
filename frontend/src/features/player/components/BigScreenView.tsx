"use client";

import { useRef, useState } from "react";
import type { FocusEvent, MouseEvent, PointerEvent } from "react";
import type { FilmProps } from "@/features/catalog";
import { ChevronLeftIcon } from "@/shared/components/icons/commonIcons";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { classNames } from "@/shared/lib/classNames";
import { leaveBigScreen } from "../engine/bigScreen";
import { useControlsVisibility } from "../hooks/useControlsVisibility";
import { useInertSurroundings } from "../hooks/useInertSurroundings";
import { usePointerTravel } from "../hooks/usePointerTravel";
import { useRaisedSubtitles } from "../hooks/useRaisedSubtitles";
import { useScreenPress } from "../hooks/useScreenPress";
import { needsControls } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { BigScreenControls } from "./BigScreenControls";
import { PlainControl } from "./PlainControl";
import { StreamStatus } from "./StreamStatus";
import { TouchControls } from "./TouchControls";
import { VideoPicture } from "./VideoPicture";

function _giveKeysBackToThePlayer({ detail }: MouseEvent) {
  const wasPointerUsed = detail > 0;
  if (wasPointerUsed && document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

export function BigScreenView({ film }: FilmProps) {
  const screenRef = useRef<HTMLElement>(null);
  const controlsRef = useRef<HTMLElement>(null);
  const isNeeded = usePlayer(needsControls);
  const hasQualities = usePlayer((player) => player.qualities.length > 0);
  const [isMenuWanted, setIsMenuWanted] = useState(false);
  const [isMouseOnControls, setIsMouseOnControls] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const isMenuOpen = isMenuWanted && hasQualities;
  const isInUse = isMouseOnControls || hasKeyboardFocus || isMenuOpen;
  const { isShown, show, hide } = useControlsVisibility(isNeeded || isInUse);

  const readTravel = usePointerTravel(show);
  const screenPress = useScreenPress({
    isMenuOpen,
    closeMenu: () => setIsMenuWanted(false),
    onTap: isShown ? hide : show,
  });
  useInertSurroundings(screenRef);
  useRaisedSubtitles(isShown, controlsRef);
  useKeyPress(
    function showOrLeave(key) {
      show();
      if (key === "escape") leaveBigScreen();
    },
    { listensOnSliders: true },
  );

  const mouseWatch = {
    onPointerEnter: ({ pointerType }: PointerEvent) => setIsMouseOnControls(pointerType === "mouse"),
    onPointerLeave: () => setIsMouseOnControls(false),
  };

  return (
    <section
      ref={screenRef}
      aria-label="Big screen"
      data-controls={isShown ? "shown" : "hidden"}
      onPointerMove={readTravel}
      onFocus={({ target }: FocusEvent<HTMLElement>) => setHasKeyboardFocus(target.matches(":focus-visible"))}
      onBlur={() => setHasKeyboardFocus(false)}
      className={classNames("big-screen fixed inset-0 z-48 overflow-hidden", !isShown && "cursor-none")}
    >
      <VideoPicture film={film} place="big" />
      <button
        type="button"
        aria-label="Play or pause"
        {...screenPress}
        className="absolute inset-0 size-full cursor-[inherit] touch-manipulation focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
      />
      <StreamStatus />
      <div className="big-screen-controls" onPointerDown={show} onClick={_giveKeysBackToThePlayer}>
        <header className="big-screen-top">
          <div {...mouseWatch} className="big-touch-targets flex min-w-0 items-center gap-2">
            <PlainControl label="Back to browsing" onClick={leaveBigScreen}>
              <ChevronLeftIcon className="size-6" />
            </PlainControl>
            <b className="truncate text-lg">{film.name}</b>
          </div>
        </header>
        <TouchControls />
        <footer {...mouseWatch} ref={controlsRef} aria-label="Full screen player" className="big-screen-bottom">
          <BigScreenControls film={film} isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuWanted} />
        </footer>
      </div>
    </section>
  );
}
