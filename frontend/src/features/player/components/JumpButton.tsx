"use client";

import { usePlayer } from "../store/usePlayer";
import type { JumpButtonProps } from "../types/controls";
import { PlainControl } from "./PlainControl";

export function JumpButton({ seconds, className }: JumpButtonProps) {
  const jumpBy = usePlayer((player) => player.jumpBy);
  const isForward = seconds > 0;

  return (
    <PlainControl
      label={`${isForward ? "Forward" : "Back"} ${Math.abs(seconds)} seconds`}
      className={className}
      onClick={() => jumpBy(seconds)}
    >
      <span className="text-xs font-bold">{isForward ? `+${seconds}` : `−${Math.abs(seconds)}`}</span>
    </PlainControl>
  );
}
