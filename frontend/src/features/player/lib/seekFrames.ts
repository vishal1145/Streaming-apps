import type { SeekFrames, SheetSpot } from "../types/player";

export function spotAt(seekFrames: SeekFrames, seconds: number): SheetSpot | null {
  const { sheetUrls, secondsBetween, frameCount, framesPerRow, framesPerSheet } = seekFrames;
  const frame = Math.max(0, Math.min(frameCount - 1, Math.round(seconds / secondsBetween)));
  const sheetUrl = sheetUrls[Math.floor(frame / framesPerSheet)];
  if (sheetUrl === undefined) return null;
  const placeOnSheet = frame % framesPerSheet;
  return { sheetUrl, column: placeOnSheet % framesPerRow, row: Math.floor(placeOnSheet / framesPerRow) };
}
