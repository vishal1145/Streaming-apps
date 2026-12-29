"use client";

import { PauseIcon, PlayIcon } from "@/shared/components/icons/commonIcons";
import { Still } from "@/shared/components/ui/Still";
import { classNames } from "@/shared/lib/classNames";
import { sceneAt } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { VideoScreenProps } from "../types/props";
import { Caption } from "./Caption";
import { SkipIntroButton } from "./SkipIntroButton";

export function VideoScreen({ film, tapLabel, onTap, corner, isCompact = false, className, ref }: VideoScreenProps) {
  const isPlaying = usePlayer((player) => player.isPlaying);
  const isTrailer = usePlayer((player) => player.isTrailer);
  const scene = usePlayer((player) => sceneAt(film, player.seconds));

  return (
    <div ref={ref} className={classNames("group/video relative overflow-hidden bg-black text-white", className)}>
      <div className="absolute inset-0">
        <Still
          imageUrl={film.artworkUrl}
          description={film.artworkDescription}
          sizes="100vw"
          isDrifting={isPlaying}
          crop={scene?.crop}
          frame="h-full"
        />
      </div>
      <button
        type="button"
        aria-label={tapLabel}
        onClick={onTap}
        className="absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
      />
      <span
        aria-hidden="true"
        className={classNames(
          "pointer-events-none absolute top-1/2 left-1/2 grid -translate-1/2 place-items-center rounded-full bg-black/60 transition-opacity",
          isCompact ? "size-12" : "size-15 sm:size-19",
          isPlaying && "opacity-0 group-hover/video:opacity-100",
        )}
      >
        {isPlaying ? <PauseIcon className="size-7" /> : <PlayIcon className="size-7" />}
      </span>
      <Caption film={film} isCompact={isCompact} />
      {isCompact ? null : (
        <>
          <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-md bg-black/60 px-2.5 py-1 text-sm font-semibold">
            {isTrailer ? "Trailer" : scene?.name}
          </span>
          <SkipIntroButton film={film} />
        </>
      )}
      <div className="absolute top-3.5 right-3.5 flex gap-2">{corner}</div>
    </div>
  );
}
