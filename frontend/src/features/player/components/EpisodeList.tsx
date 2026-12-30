"use client";

import { mainVideosOf } from "@/features/catalog";
import type { FilmProps } from "@/features/catalog";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { classNames } from "@/shared/lib/classNames";
import { formatDuration } from "@/shared/lib/formatters";
import { startFilm } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";

export function EpisodeList({ film }: FilmProps) {
  const playingId = usePlayer((player) => player.video?.id);
  if (film.kind !== "SERIES") return null;

  return (
    <section aria-label="Episodes" className="mt-8">
      <SectionHeading title="Episodes" />
      <ol>
        {mainVideosOf(film).map((episode) => (
          <li key={episode.id}>
            <button
              type="button"
              aria-current={episode.id === playingId}
              onClick={() => void startFilm(film, episode)}
              className={classNames(
                "grid w-full cursor-pointer grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent",
                episode.id === playingId && "bg-tile",
              )}
            >
              <span className="text-right font-mono text-sm text-soft">{episode.episodeNumber}</span>
              <b className="truncate">{episode.name}</b>
              <span className="font-mono text-sm text-soft">{formatDuration(episode.durationSeconds)}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
