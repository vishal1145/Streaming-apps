"use client";

import { usePlayer } from "../store/usePlayer";
import { SeekFrame } from "./SeekFrame";

export function HeldFrame() {
  const seekFrames = usePlayer((player) => player.seekFrames);
  const heldSeconds = usePlayer((player) => player.heldSeconds);
  if (seekFrames === null || heldSeconds === null) return null;
  const shape = seekFrames.frameWidth / seekFrames.frameHeight;

  return (
    <div className="@container-size pointer-events-none absolute inset-0 grid place-items-center">
      <div style={{ width: `min(100cqw, ${shape} * 100cqh)` }}>
        <SeekFrame seekFrames={seekFrames} seconds={heldSeconds} />
      </div>
    </div>
  );
}
