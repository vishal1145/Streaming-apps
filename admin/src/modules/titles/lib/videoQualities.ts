import type { TitleVideo } from "../types/editor";
import type { QualityMark, QualityState } from "../types/quality";

const _QUALITIES = [
  { pixels: 480, quality: "480p" },
  { pixels: 720, quality: "720p" },
  { pixels: 1080, quality: "1080p" },
] as const;

export function qualityMarksOf({ readyQualities, isConverting, status }: TitleVideo): QualityMark[] {
  const nextToMake = _QUALITIES.find(({ pixels }) => !readyQualities.includes(pixels));

  function stateOf(pixels: number): QualityState | null {
    if (readyQualities.includes(pixels)) return "ready";
    if (isConverting) return pixels === nextToMake?.pixels ? "converting" : "waiting";
    return status === "FAILED" ? "failed" : null;
  }

  return _QUALITIES.flatMap(function markQuality({ pixels, quality }) {
    const state = stateOf(pixels);
    return state === null ? [] : [{ quality, state }];
  });
}
