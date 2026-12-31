import { toAppError } from "@/core/error-handling";
import type { Film, FilmVideo } from "@/features/catalog";
import { requestPlayback } from "../api/playbackApi";
import { AUTOMATIC_LEVEL, NOTHING_LOADED, usePlayer } from "../store/usePlayer";
import type { OpenStream, Playback, PreparedPlayback } from "../types/player";
import { leaveBigScreen } from "./bigScreen";
import { openStream } from "./openStream";
import { forgetPreparedVideos, takePreparedVideo } from "./preparedVideos";
import { forgetSheets, holdFrame, loadSheets } from "./seekPreview";
import { changeVolume, showSubtitles, videoElement } from "./videoElement";

const _STREAM_STOPPED = "The video stopped loading. Check your connection and try again.";
const _NEAR_THE_END_SECONDS = 1;
const _MORE_PRESSES_WITHIN_MS = 600;
const _LOUDEST = 100;

let _stream: OpenStream | null = null;
let _latestStart = 0;
let _jumpTimer: ReturnType<typeof setTimeout> | undefined;
let _volumeBeforeMuting = _LOUDEST;

function _closeStream(): void {
  clearTimeout(_jumpTimer);
  forgetSheets();
  _stream?.close();
  _stream = null;
}

async function _playWhenAllowed(): Promise<void> {
  try {
    await videoElement().play();
  } catch {
    usePlayer.setState({ isPlaying: false });
  }
}

async function _openPlayback(playback: PreparedPlayback, startAtSeconds: number, startNumber: number): Promise<void> {
  const element = videoElement();
  const stream = await openStream(element, playback.playlistUrl, startAtSeconds, {
    onQualities: (qualities) => usePlayer.setState({ qualities }),
    onLevelChange: (playingLevel) => usePlayer.setState({ playingLevel }),
    onLinkExpired: () => void restartFilm(),
    onFailure: () => usePlayer.setState({ problem: _STREAM_STOPPED, isWaiting: false }),
  });
  if (startNumber !== _latestStart) {
    stream.close();
    return;
  }
  _stream = stream;
  const { chosenLevel, hasSubtitles } = usePlayer.getState();
  element.addEventListener("loadedmetadata", () => showSubtitles(hasSubtitles), { once: true });
  const { seekFrames } = playback;
  if (seekFrames !== null) {
    element.addEventListener("loadeddata", () => void loadSheets(seekFrames, startAtSeconds), { once: true });
  }
  if (chosenLevel !== AUTOMATIC_LEVEL) stream.chooseLevel(chosenLevel);
  await _playWhenAllowed();
}

export function showFilm(film: Film, video: FilmVideo, seconds = 0): void {
  usePlayer.setState({ ...NOTHING_LOADED, film, video, seconds, durationSeconds: video.durationSeconds });
}

async function _rememberWatchSession(started: Promise<Playback>, startNumber: number): Promise<void> {
  try {
    const { watchSessionId } = await started;
    if (startNumber === _latestStart) usePlayer.setState({ watchSessionId });
  } catch {
    return;
  }
}

async function _findPlayback(videoId: string, startNumber: number, startAtSeconds?: number): Promise<PreparedPlayback> {
  const prepared = takePreparedVideo(videoId, startAtSeconds);
  const started = requestPlayback(videoId);
  void _rememberWatchSession(started, startNumber);
  return prepared === null ? started : prepared.catch(() => started);
}

export async function startFilm(film: Film, video: FilmVideo, startAtSeconds?: number): Promise<void> {
  _latestStart += 1;
  const startNumber = _latestStart;
  _closeStream();
  videoElement().load();
  showFilm(film, video, startAtSeconds);
  usePlayer.setState({ hasStarted: true, isPlaying: true, isWaiting: true, chosenLevel: AUTOMATIC_LEVEL });

  try {
    const playback = await _findPlayback(video.id, startNumber, startAtSeconds);
    if (startNumber !== _latestStart) return;
    const seconds = startAtSeconds ?? playback.resumeAtSeconds;
    const { scenes, seekFrames } = playback;
    usePlayer.setState({ scenes, seekFrames, seconds });
    await _openPlayback(playback, seconds, startNumber);
  } catch (error) {
    if (startNumber !== _latestStart) return;
    usePlayer.setState({ problem: toAppError(error).message, isPlaying: false, isWaiting: false });
  }
}

export async function restartFilm(): Promise<void> {
  const { film, video, seconds } = usePlayer.getState();
  if (film !== null && video !== null) await startFilm(film, video, seconds);
}

export function togglePlaying(): void {
  const { film, isPlaying, problem } = usePlayer.getState();
  if (film === null) return;
  if (_stream === null || problem !== null) void restartFilm();
  else if (isPlaying) videoElement().pause();
  else void _playWhenAllowed();
}

function _reachable(seconds: number): number {
  const { durationSeconds } = usePlayer.getState();
  return Math.max(0, Math.min(durationSeconds - _NEAR_THE_END_SECONDS, seconds));
}

export function aimAt(seconds: number): void {
  clearTimeout(_jumpTimer);
  usePlayer.setState({ aimSeconds: _reachable(seconds) });
}

export function stopAiming(): void {
  clearTimeout(_jumpTimer);
  usePlayer.setState({ aimSeconds: null });
}

export function jumpTo(seconds: number): void {
  const reachable = _reachable(seconds);
  stopAiming();
  usePlayer.setState({ seconds: reachable });
  if (_stream === null) return;
  const element = videoElement();
  holdFrame(element, reachable);
  element.currentTime = reachable;
}

export function jumpSoon(seconds: number): void {
  aimAt(seconds);
  _jumpTimer = setTimeout(() => jumpTo(seconds), _MORE_PRESSES_WITHIN_MS);
}

export function jumpBy(seconds: number): void {
  const { aimSeconds, seconds: now } = usePlayer.getState();
  jumpSoon((aimSeconds ?? now) + seconds);
}

export function playFrom(seconds: number): void {
  jumpTo(seconds);
  if (_stream === null) void restartFilm();
  else void _playWhenAllowed();
}

export function closePlayer(): void {
  _latestStart += 1;
  _closeStream();
  forgetPreparedVideos();
  leaveBigScreen();
  usePlayer.setState({ ...NOTHING_LOADED, isLightsOff: false });
}

export function hideMiniScreen(): void {
  videoElement().pause();
  usePlayer.setState({ hasStarted: false });
}

export function toggleSubtitles(): void {
  const hasSubtitles = !usePlayer.getState().hasSubtitles;
  usePlayer.setState({ hasSubtitles });
  showSubtitles(hasSubtitles);
}

export function chooseQuality(level: number): void {
  usePlayer.setState({ chosenLevel: level });
  _stream?.chooseLevel(level);
}

export function setVolume(volume: number): void {
  usePlayer.setState({ volume });
  changeVolume(volume);
}

export function changeVolumeBy(step: number): void {
  setVolume(Math.max(0, Math.min(_LOUDEST, usePlayer.getState().volume + step)));
}

export function toggleMuted(): void {
  const { volume } = usePlayer.getState();
  if (volume > 0) _volumeBeforeMuting = volume;
  setVolume(volume > 0 ? 0 : _volumeBeforeMuting);
}
