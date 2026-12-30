"use client";

import { ExitBigScreenIcon } from "@/shared/components/icons/playerIcons";
import { leaveBigScreen } from "../engine/bigScreen";
import type { BigScreenControlsProps } from "../types/controls";
import { JumpButton } from "./JumpButton";
import { MuteButton } from "./MuteButton";
import { PlainControl } from "./PlainControl";
import { PlayButton } from "./PlayButton";
import { PlayedTime } from "./PlayedTime";
import { QualityMenu } from "./QualityMenu";
import { SeekBar } from "./SeekBar";
import { StepButton } from "./StepButton";
import { SubtitlesButton } from "./SubtitlesButton";
import { VolumeSlider } from "./VolumeSlider";

export function BigScreenControls({ film, isMenuOpen, onMenuOpenChange }: BigScreenControlsProps) {
  return (
    <div className="big-screen-bar">
      <div className="big-screen-seek">
        <SeekBar film={film} />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <div className="flex items-center gap-1 touch-screen:hidden">
            <PlayButton />
            <StepButton step={-1} />
            <StepButton step={1} />
            <JumpButton seconds={-10} />
            <JumpButton seconds={10} />
            <MuteButton />
            <VolumeSlider />
          </div>
          <PlayedTime />
        </div>
        <div className="big-touch-targets flex items-center gap-1">
          <SubtitlesButton />
          <QualityMenu isOpen={isMenuOpen} onOpenChange={onMenuOpenChange} />
          <PlainControl label="Exit full screen" onClick={leaveBigScreen}>
            <ExitBigScreenIcon />
          </PlainControl>
        </div>
      </div>
    </div>
  );
}
