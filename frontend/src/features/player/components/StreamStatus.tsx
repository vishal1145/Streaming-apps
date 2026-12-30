"use client";

import { Button } from "@/shared/components/ui/Button";
import { restartFilm } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";

export function StreamStatus() {
  const problem = usePlayer((player) => player.problem);
  const isWaiting = usePlayer((player) => player.isWaiting);

  if (problem !== null) {
    return (
      <div
        role="alert"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 p-4 text-center font-semibold"
      >
        {problem}
        <Button type="button" tone="accent" size="sm" onClick={() => void restartFilm()}>
          Try again
        </Button>
      </div>
    );
  }

  return isWaiting ? (
    <span role="status" className="pointer-events-none absolute inset-0 grid place-items-center">
      <span className="loading-ring size-15 rounded-full" />
      <span className="sr-only">Loading the video</span>
    </span>
  ) : null;
}
