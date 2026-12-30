import type { SubtitleSpace } from "../types/player";
import { videoElement } from "./videoElement";

const _FULL_PERCENT = 100;
const _LINE_SHARE_OF_PICTURE = 0.06;

function _linePercent(cue: VTTCue, { screenHeight, pictureSize, coveredHeight }: SubtitleSpace): number {
  const lineHeight = Math.min(pictureSize.width, pictureSize.height) * _LINE_SHARE_OF_PICTURE;
  const textHeight = cue.text.split("\n").length * lineHeight;
  return Math.max(0, ((screenHeight - coveredHeight - textHeight) / screenHeight) * _FULL_PERCENT);
}

export function raiseSubtitles(space: SubtitleSpace): () => void {
  const raisedCues = new Set<VTTCue>();
  const watching = new AbortController();
  const { textTracks } = videoElement();

  function raise(cues: TextTrackCueList | null): void {
    for (const cue of Array.from(cues ?? []) as VTTCue[]) {
      if (raisedCues.has(cue) || cue.line !== "auto") continue;
      raisedCues.add(cue);
      cue.snapToLines = false;
      cue.line = _linePercent(cue, space);
    }
  }

  for (const track of Array.from(textTracks)) {
    raise(track.cues);
    track.addEventListener("cuechange", () => raise(track.activeCues), { signal: watching.signal });
  }

  return function lowerSubtitles() {
    watching.abort();
    for (const cue of raisedCues) {
      cue.line = "auto";
      cue.snapToLines = true;
    }
  };
}
