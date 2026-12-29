"use client";

import type { FilmProps } from "@/features/catalog";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { Still } from "@/shared/components/ui/Still";
import { classNames } from "@/shared/lib/classNames";
import { formatClock } from "@/shared/lib/formatters";
import { sceneAt } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";

export function SceneList({ film }: FilmProps) {
  const currentScene = usePlayer((player) => sceneAt(film, player.seconds)?.name);

  function playFrom(seconds: number) {
    usePlayer.getState().start(film, { seconds });
  }

  return (
    <section aria-label="Scenes" className="mt-8">
      <SectionHeading title="Scenes" />
      <ol className="poster-shelf grid-cols-5 gap-2.5 lg:grid">
        {film.scenes.map((scene) => {
          const isCurrent = scene.name === currentScene;
          return (
            <li key={scene.name} className="w-32 shrink-0 lg:w-auto">
              <button
                type="button"
                aria-current={isCurrent}
                onClick={() => playFrom(scene.startsAtSeconds)}
                className={classNames(
                  "flex w-full cursor-pointer flex-col gap-1.5 rounded-xl p-1.5 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent",
                  isCurrent && "bg-raised",
                )}
              >
                <Still
                  imageUrl={film.artworkUrl}
                  crop={scene.crop}
                  className={classNames("w-full rounded-md", isCurrent && "outline-2 outline-accent")}
                />
                <b className="leading-tight">{scene.name}</b>
                <span className="font-mono text-xs text-soft">{formatClock(scene.startsAtSeconds)}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
