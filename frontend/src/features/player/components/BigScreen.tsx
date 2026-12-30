"use client";

import { Button } from "@/shared/components/ui/Button";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { togglePlaying } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";
import { VideoScreen } from "./VideoScreen";

function _leaveBigScreen() {
  usePlayer.setState({ isBigScreen: false });
}

export function BigScreen() {
  const film = usePlayer((player) => player.film);
  const isBigScreen = usePlayer((player) => player.isBigScreen);

  useKeyPress(function leaveWithEscape(key) {
    if (key === "escape") _leaveBigScreen();
  });

  if (film === null || !isBigScreen) return null;

  return (
    <section aria-label="Big screen" className="absolute inset-x-2 top-2 bottom-24 z-40 max-sm:bottom-34">
      <VideoScreen
        film={film}
        place="big"
        tapLabel="Play or pause"
        onTap={togglePlaying}
        className="size-full rounded-2xl"
        corner={
          <Button type="button" tone="quiet" size="sm" onClick={_leaveBigScreen}>
            Back to browsing
          </Button>
        }
      />
    </section>
  );
}
