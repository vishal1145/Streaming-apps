import { classNames } from "@/shared/lib/classNames";
import { spotAt } from "../lib/seekFrames";
import type { SeekFrameProps } from "../types/props";

const _FULL_PERCENT = 100;

function _placePercent(place: number, howMany: number): number {
  return howMany > 1 ? (place / (howMany - 1)) * _FULL_PERCENT : 0;
}

export function SeekFrame({ seekFrames, seconds, className }: SeekFrameProps) {
  const { frameWidth, frameHeight, framesPerRow, framesPerSheet } = seekFrames;
  const rowsPerSheet = framesPerSheet / framesPerRow;
  const spot = spotAt(seekFrames, seconds);
  if (spot === null) return null;

  return (
    <span
      aria-hidden="true"
      data-testid="seek-frame"
      style={{
        aspectRatio: `${frameWidth} / ${frameHeight}`,
        backgroundImage: `url("${spot.sheetUrl}")`,
        backgroundSize: `${framesPerRow * _FULL_PERCENT}% ${rowsPerSheet * _FULL_PERCENT}%`,
        backgroundPosition: `${_placePercent(spot.column, framesPerRow)}% ${_placePercent(spot.row, rowsPerSheet)}%`,
      }}
      className={classNames("block", className)}
    />
  );
}
