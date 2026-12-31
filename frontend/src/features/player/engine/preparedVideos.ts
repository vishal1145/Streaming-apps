import { requestPreparedPlayback } from "../api/playbackApi";
import type { PreparedPlayback, PreparedVideo } from "../types/player";
import { forgetReadyPlayers, preparePlayer } from "./streamPlayer";

const _STAYS_FRESH_MS = 600_000;
const _POINTED_FOR_MS = 100;

const _preparedVideos = new Map<string, PreparedVideo>();
let _pointTimer: ReturnType<typeof setTimeout> | undefined;

async function _prepare(videoId: string, startAtSeconds?: number): Promise<PreparedPlayback> {
  const playback = await requestPreparedPlayback(videoId);
  await preparePlayer(playback.playlistUrl, startAtSeconds ?? playback.resumeAtSeconds);
  return playback;
}

function _findFresh(videoId: string, startAtSeconds?: number): PreparedVideo | undefined {
  const prepared = _preparedVideos.get(videoId);
  if (prepared === undefined || prepared.startAtSeconds !== startAtSeconds) return undefined;
  return Date.now() - prepared.preparedAt < _STAYS_FRESH_MS ? prepared : undefined;
}

export function prepareVideo(videoId: string, startAtSeconds?: number): void {
  if (_findFresh(videoId, startAtSeconds) !== undefined) return;
  const playback = _prepare(videoId, startAtSeconds);
  const prepared = { playback, startAtSeconds, preparedAt: Date.now() };
  _preparedVideos.set(videoId, prepared);
  playback.catch(function forgetFailure() {
    if (_preparedVideos.get(videoId) === prepared) _preparedVideos.delete(videoId);
  });
}

export function takePreparedVideo(videoId: string, startAtSeconds?: number): Promise<PreparedPlayback> | null {
  const prepared = _findFresh(videoId, startAtSeconds);
  _preparedVideos.delete(videoId);
  return prepared?.playback ?? null;
}

export function stopPointing(): void {
  clearTimeout(_pointTimer);
}

export function whenPointedAt(prepare: () => void): void {
  stopPointing();
  _pointTimer = setTimeout(prepare, _POINTED_FOR_MS);
}

export function forgetPreparedVideos(): void {
  stopPointing();
  _preparedVideos.clear();
  forgetReadyPlayers();
}
