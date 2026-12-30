import { spotAt } from "../lib/seekFrames";
import { usePlayer } from "../store/usePlayer";
import type { SeekFrames } from "../types/player";

const _COUNTS_AS_ARRIVED_SECONDS = 1;

let _isWatching = false;
let _sheets: HTMLImageElement[] = [];

function _loadSheet(sheetUrl: string): Promise<void> {
  return new Promise((resolve) => {
    const sheet = new Image();
    sheet.fetchPriority = "low";
    sheet.onload = () => resolve();
    sheet.onerror = () => resolve();
    sheet.src = sheetUrl;
    _sheets.push(sheet);
  });
}

export function forgetSheets(): void {
  _sheets = [];
}

export async function loadSheets(seekFrames: SeekFrames, seconds: number): Promise<void> {
  forgetSheets();
  const wanted = _sheets;
  const nearest = spotAt(seekFrames, seconds)?.sheetUrl;
  const nearestFirst = seekFrames.sheetUrls.toSorted(
    (first, second) => Number(second === nearest) - Number(first === nearest),
  );
  for (const sheetUrl of nearestFirst) {
    if (_sheets !== wanted) return;
    await _loadSheet(sheetUrl);
  }
}

function _letGoWhenShown(element: HTMLVideoElement): void {
  _isWatching = true;
  element.requestVideoFrameCallback(function checkPicture(_now, { mediaTime }) {
    const { heldSeconds } = usePlayer.getState();
    const hasArrived =
      heldSeconds === null || (!element.seeking && Math.abs(mediaTime - heldSeconds) < _COUNTS_AS_ARRIVED_SECONDS);
    if (!hasArrived) {
      _letGoWhenShown(element);
      return;
    }
    _isWatching = false;
    usePlayer.setState({ heldSeconds: null });
  });
}

export function holdFrame(element: HTMLVideoElement, seconds: number): void {
  if (usePlayer.getState().seekFrames === null) return;
  if (!("requestVideoFrameCallback" in element)) return;
  usePlayer.setState({ heldSeconds: seconds });
  if (!_isWatching) _letGoWhenShown(element);
}
