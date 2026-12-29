"use client";

import { Button } from "@/shared/components/ui/Button";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { usePlayer } from "../store/usePlayer";
import { VideoScreen } from "./VideoScreen";

export function BigScreen() {
  const { film, isBigScreen, togglePlaying, setBigScreen } = usePlayer();

  useKeyPress(function leaveWithEscape(key) {
    if (key === "escape") setBigScreen(false);
  });

  if (film === null || !isBigScreen) return null;

  return (
    <section aria-label="Big screen" className="absolute inset-x-2 top-2 bottom-24 z-40 max-sm:bottom-34">
      <VideoScreen
        film={film}
        tapLabel="Play or pause"
        onTap={togglePlaying}
        className="size-full rounded-2xl"
        corner={
          <Button type="button" tone="quiet" size="sm" onClick={() => setBigScreen(false)}>
            Back to browsing
          </Button>
        }
      />
    </section>
  );
}
