"use client";

import { categoryText } from "@/features/catalog";
import Link from "next/link";
import { SaveButton } from "@/features/library";
import { NextIcon, PreviousIcon, SidePanelIcon } from "@/shared/components/icons/playerIcons";
import { ProgressLine } from "@/shared/components/ui/ProgressLine";
import { Still } from "@/shared/components/ui/Still";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { useStepFilm } from "../hooks/useStepFilm";
import { sceneAt } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { PlayerBarProps } from "../types/props";
import { BigScreenButton } from "./BigScreenButton";
import { JumpButton } from "./JumpButton";
import { PlainControl } from "./PlainControl";
import { PlayButton } from "./PlayButton";
import { SeekBar } from "./SeekBar";
import { QualitySelect } from "./QualitySelect";
import { VolumeSlider } from "./VolumeSlider";
import { SubtitlesButton } from "./SubtitlesButton";

const _FULL_PERCENT = 100;

export function PlayerBar({ isPanelOpen, onTogglePanel }: PlayerBarProps) {
  const film = usePlayer((player) => player.film);
  const seconds = usePlayer((player) => player.seconds);
  const durationSeconds = usePlayer((player) => player.durationSeconds);
  const sceneName = usePlayer((player) => sceneAt(player.scenes, player.seconds)?.name);
  const stepFilm = useStepFilm();
  if (film === null) return null;

  return (
    <footer
      aria-label="Player"
      className="dimmable-bar relative z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3.5 px-2 py-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]"
    >
      <ProgressLine
        percent={(seconds / Math.max(1, durationSeconds)) * _FULL_PERCENT}
        className="absolute inset-x-2 top-0 h-0.75 lg:hidden"
      />
      <div className="flex items-center gap-3">
        <Link
          href={APP_ROUTES.watch(film.slug)}
          aria-label="Open the video"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Still imageUrl={film.backdropUrl} sizes="92px" className="w-18 rounded-md sm:w-23" />
        </Link>
        <div className="min-w-0">
          <b className="block truncate leading-tight">{film.name}</b>
          <span className="block truncate text-sm text-soft">
            {sceneName ? `${sceneName} · ${categoryText(film)}` : categoryText(film)}
          </span>
        </div>
        <SaveButton film={film} />
      </div>
      <div className="flex flex-col items-center gap-0.5">
        <div className="flex items-center gap-2">
          <JumpButton seconds={-10} className="max-sm:hidden" />
          <PlainControl label="Previous film" className="max-sm:hidden" onClick={() => stepFilm(-1)}>
            <PreviousIcon />
          </PlainControl>
          <PlayButton />
          <PlainControl label="Next film" onClick={() => stepFilm(1)}>
            <NextIcon />
          </PlainControl>
          <JumpButton seconds={10} className="max-sm:hidden" />
        </div>
        <div className="hidden w-full lg:block">
          <SeekBar film={film} />
        </div>
      </div>
      <div className="hidden items-center justify-end gap-1 lg:flex">
        <SubtitlesButton />
        <QualitySelect />
        <VolumeSlider />
        <PlainControl label="Show or hide the side panel" aria-pressed={isPanelOpen} onClick={onTogglePanel}>
          <SidePanelIcon />
        </PlainControl>
        <BigScreenButton />
      </div>
    </footer>
  );
}
