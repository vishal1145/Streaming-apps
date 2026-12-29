"use client";

import type { FilmProps } from "@/features/catalog";
import { BigScreenButton } from "./BigScreenButton";
import { JumpButton } from "./JumpButton";
import { SeekBar } from "./SeekBar";
import { SubtitlesButton } from "./SubtitlesButton";

export function PhoneControls({ film }: FilmProps) {
  return (
    <div className="mt-2.5 lg:hidden">
      <SeekBar film={film} />
      <div className="flex justify-center gap-2.5">
        <JumpButton seconds={-10} />
        <JumpButton seconds={10} />
        <SubtitlesButton />
        <BigScreenButton />
      </div>
    </div>
  );
}
