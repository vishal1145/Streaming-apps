"use client";

import { isFreeToWatch } from "@/features/catalog";
import type { FilmProps } from "@/features/catalog";
import { Button } from "@/shared/components/ui/Button";
import { INTRO_ENDS_AT_SECONDS } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";

export function SkipIntroButton({ film }: FilmProps) {
  const isInIntro = usePlayer((player) => !player.isTrailer && player.seconds < INTRO_ENDS_AT_SECONDS);
  const jumpTo = usePlayer((player) => player.jumpTo);
  if (!isInIntro || isFreeToWatch(film)) return null;

  return (
    <Button
      type="button"
      className="absolute right-3.5 bottom-3.5 max-sm:top-16 max-sm:bottom-auto"
      onClick={() => jumpTo(INTRO_ENDS_AT_SECONDS)}
    >
      Skip intro
    </Button>
  );
}
