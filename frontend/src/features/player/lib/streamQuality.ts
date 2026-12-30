import type { PictureSize } from "../types/player";

const _WIDE_SCREEN = 16 / 9;
const _USUAL_HEIGHTS = [240, 360, 480, 720, 1080, 1440, 2160];
const _LOWEST_GOOD_HEIGHT = 720;

export function usualHeight({ width, height }: PictureSize): number {
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  const comparable = Math.max(short, long / _WIDE_SCREEN);
  return _USUAL_HEIGHTS.reduce(
    (closest, candidate) => (Math.abs(candidate - comparable) < Math.abs(closest - comparable) ? candidate : closest),
    Number.POSITIVE_INFINITY,
  );
}

export function lowestGoodLevel(levels: readonly PictureSize[]): number {
  const level = levels.findIndex((size) => usualHeight(size) >= _LOWEST_GOOD_HEIGHT);
  return level < 0 ? levels.length - 1 : level;
}
