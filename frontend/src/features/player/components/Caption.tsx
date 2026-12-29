"use client";

import { classNames } from "@/shared/lib/classNames";
import { captionAt } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { VideoPartProps } from "../types/props";

export function Caption({ film, isCompact }: VideoPartProps) {
  const line = usePlayer((player) => (player.hasSubtitles ? captionAt(film, player.seconds) : undefined));
  if (line === undefined) return null;

  return (
    <p
      className={classNames(
        "pointer-events-none absolute bottom-[7%] left-1/2 w-max max-w-[calc(100%-28px)] -translate-x-1/2 rounded-lg bg-black/70 px-3.5 py-1 text-center text-sm font-semibold",
        isCompact ? "max-sm:hidden" : "sm:text-xl",
      )}
    >
      {line}
    </p>
  );
}
