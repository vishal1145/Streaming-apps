"use client";

import { useState } from "react";
import type { PointerEvent } from "react";
import { Still } from "@/shared/components/ui/Still";
import { formatClock } from "@/shared/lib/formatters";
import type { FilmProps } from "@/features/catalog";
import { sceneAt, totalSeconds } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { TimePeek } from "../types/props";

const _FULL_PERCENT = 100;

export function SeekBar({ film }: FilmProps) {
  const { seconds, isTrailer, jumpTo } = usePlayer();
  const [peek, setPeek] = useState<TimePeek | null>(null);
  const total = totalSeconds(film, isTrailer);
  const peekScene = peek && sceneAt(film, peek.seconds);

  function peekAtPointer(event: PointerEvent<HTMLInputElement>) {
    if (event.pointerType !== "mouse") return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (event.clientX - left) / width));
    setPeek({ percent: share * _FULL_PERCENT, seconds: share * total });
  }

  return (
    <div className="flex w-full items-center gap-2.5 font-mono text-xs text-soft">
      <span>{formatClock(seconds)}</span>
      <div className="relative flex flex-1 items-center">
        <input
          type="range"
          aria-label="Seek"
          aria-valuetext={formatClock(seconds)}
          min={0}
          max={total}
          value={seconds}
          onChange={(event) => jumpTo(Number(event.target.value))}
          onPointerMove={peekAtPointer}
          onPointerLeave={() => setPeek(null)}
          className="h-6 w-full cursor-pointer accent-strong"
        />
        {isTrailer
          ? null
          : film.scenes
              .slice(1)
              .map((scene) => (
                <span
                  key={scene.name}
                  aria-hidden="true"
                  style={{ left: `${(scene.startsAtSeconds / total) * _FULL_PERCENT}%` }}
                  className="pointer-events-none absolute h-2.5 w-0.75 -translate-x-1/2 rounded-xs bg-ground"
                />
              ))}
        {peek ? (
          <div
            aria-hidden="true"
            style={{ left: `${peek.percent}%` }}
            className="pointer-events-none absolute bottom-8 z-50 w-45 -translate-x-1/2 rounded-xl bg-raised p-1.5 pb-2 text-center text-strong shadow-2xl"
          >
            <Still imageUrl={film.artworkUrl} crop={peekScene?.crop} sizes="180px" className="mb-1.5" />
            <b className="block text-sm">{formatClock(peek.seconds)}</b>
            <span className="font-sans">{isTrailer ? "Trailer" : peekScene?.name}</span>
          </div>
        ) : null}
      </div>
      <span>{formatClock(total)}</span>
    </div>
  );
}
