"use client";

import { formatClock } from "@/shared/lib/formatters";
import { usePlayer } from "../store/usePlayer";

export function PlayedTime() {
  const seconds = usePlayer((player) => Math.floor(player.aimSeconds ?? player.seconds));
  const total = usePlayer((player) => Math.floor(player.durationSeconds));

  return (
    <span className="px-2 font-mono text-sm whitespace-nowrap">
      {formatClock(seconds)} / {formatClock(total)}
    </span>
  );
}
