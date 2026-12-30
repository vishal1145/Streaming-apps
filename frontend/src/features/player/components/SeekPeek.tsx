"use client";

import { Still } from "@/shared/components/ui/Still";
import { formatClock } from "@/shared/lib/formatters";
import { sceneAt, sceneCrop } from "../lib/playback";
import { peekLeft } from "../lib/seekTrack";
import { usePlayer } from "../store/usePlayer";
import type { SeekPeekProps } from "../types/props";
import { SeekFrame } from "./SeekFrame";

const _ARTWORK_WIDTH_PX = 180;
const _EDGE_PX = 6;

export function SeekPeek({ film, seconds, share, scenes }: SeekPeekProps) {
  const seekFrames = usePlayer((player) => player.seekFrames);
  const scene = sceneAt(scenes, seconds);
  const width = (seekFrames?.frameWidth ?? _ARTWORK_WIDTH_PX) + 2 * _EDGE_PX;

  return (
    <div
      aria-hidden="true"
      data-testid="seek-peek"
      style={{ width, padding: _EDGE_PX, left: peekLeft(share, width) }}
      className="pointer-events-none absolute bottom-8 z-50 -translate-x-1/2 rounded-xl bg-raised text-center text-strong shadow-2xl"
    >
      {seekFrames ? (
        <SeekFrame seekFrames={seekFrames} seconds={seconds} className="mb-1.5 rounded-lg" />
      ) : (
        <Still imageUrl={film.backdropUrl} crop={sceneCrop(scenes, scene)} sizes="180px" className="mb-1.5" />
      )}
      <b className="block text-sm">{formatClock(seconds)}</b>
      <span className="font-sans">{scene?.name}</span>
    </div>
  );
}
