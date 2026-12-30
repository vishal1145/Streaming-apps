"use client";

import { useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { FilmProps } from "@/features/catalog";
import { formatClock } from "@/shared/lib/formatters";
import { aimAt, jumpSoon, jumpTo, stopAiming } from "../engine/playerControls";
import { arrowStep } from "../lib/arrowStep";
import { shareAt } from "../lib/seekTrack";
import { usePlayer } from "../store/usePlayer";
import { SeekPeek } from "./SeekPeek";

const _FULL_PERCENT = 100;

export function SeekBar({ film }: FilmProps) {
  const playedSeconds = usePlayer((player) => Math.floor(player.seconds));
  const total = usePlayer((player) => Math.floor(player.durationSeconds));
  const scenes = usePlayer((player) => player.scenes);
  const aimSeconds = usePlayer((player) => player.aimSeconds);
  const [hoverSeconds, setHoverSeconds] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const seconds = aimSeconds ?? playedSeconds;
  const peekSeconds = aimSeconds ?? hoverSeconds;

  function secondsUnder(event: PointerEvent<HTMLDivElement>): number {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    return shareAt(event.clientX, left, width) * total;
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    aimAt(secondsUnder(event));
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (isDragging) aimAt(secondsUnder(event));
    else if (event.pointerType === "mouse") setHoverSeconds(secondsUnder(event));
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    setIsDragging(false);
    setHoverSeconds(event.pointerType === "mouse" ? secondsUnder(event) : null);
    jumpTo(secondsUnder(event));
  }

  function handlePointerCancel() {
    setIsDragging(false);
    setHoverSeconds(null);
    stopAiming();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const step = arrowStep(event.key.toLowerCase());
    if (step === null) return;
    event.preventDefault();
    jumpSoon(seconds + step);
  }

  return (
    <div className="flex w-full items-center gap-2.5 font-mono text-xs text-soft">
      <span>{formatClock(seconds)}</span>
      <div
        data-testid="seek-track"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={() => setHoverSeconds(null)}
        className="relative flex flex-1 cursor-pointer touch-none items-center"
      >
        <input
          type="range"
          aria-label="Seek"
          aria-valuetext={formatClock(seconds)}
          min={0}
          max={total}
          value={Math.floor(seconds)}
          onChange={(event) => jumpSoon(Number(event.target.value))}
          onKeyDown={handleKeyDown}
          className="pointer-events-none h-6 w-full accent-strong"
        />
        {scenes.slice(1).map((scene) => (
          <span
            key={scene.startsAtSeconds}
            aria-hidden="true"
            style={{ left: `${(scene.startsAtSeconds / total) * _FULL_PERCENT}%` }}
            className="pointer-events-none absolute h-2.5 w-0.75 -translate-x-1/2 rounded-xs bg-ground"
          />
        ))}
        {peekSeconds === null ? null : (
          <SeekPeek film={film} seconds={peekSeconds} share={peekSeconds / Math.max(1, total)} scenes={scenes} />
        )}
      </div>
      <span>{formatClock(total)}</span>
    </div>
  );
}
