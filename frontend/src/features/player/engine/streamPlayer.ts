import type Hls from "hls.js";
import { AUTOMATIC_LEVEL } from "../store/usePlayer";
import { limitToScreen } from "./limitToScreen";

const _BUFFER_AHEAD_SECONDS = 30;
const _BUFFER_BEHIND_SECONDS = 30;
const _MOST_READY = 3;
const _FASTEST_FIRST_GUESS_BITS = 5_000_000;

const _readyPlayers = new Map<string, Hls>();
let _internetBitsPerSecond: number | undefined;

export async function loadPlayerCode(): Promise<typeof Hls> {
  const { default: HlsPlayer } = await import("hls.js");
  return HlsPlayer;
}

function _createPlayer(HlsPlayer: typeof Hls, startAtSeconds: number): Hls {
  return new HlsPlayer({
    startPosition: startAtSeconds,
    startLevel: AUTOMATIC_LEVEL,
    startFragPrefetch: true,
    testBandwidth: false,
    ...(_internetBitsPerSecond === undefined ? {} : { abrEwmaDefaultEstimate: _internetBitsPerSecond }),
    capLevelToPlayerSize: true,
    capLevelController: limitToScreen(HlsPlayer),
    maxBufferLength: _BUFFER_AHEAD_SECONDS,
    maxMaxBufferLength: _BUFFER_AHEAD_SECONDS,
    backBufferLength: _BUFFER_BEHIND_SECONDS,
  });
}

function _forget(playlistUrl: string): void {
  _readyPlayers.get(playlistUrl)?.destroy();
  _readyPlayers.delete(playlistUrl);
}

export async function preparePlayer(playlistUrl: string, startAtSeconds: number): Promise<void> {
  const HlsPlayer = await loadPlayerCode();
  if (!HlsPlayer.isSupported()) return;
  const hls = _createPlayer(HlsPlayer, startAtSeconds);
  _readyPlayers.set(playlistUrl, hls);
  hls.on(HlsPlayer.Events.ERROR, function forgetWhenBroken(_event, { fatal: isFatal }) {
    if (isFatal && _readyPlayers.get(playlistUrl) === hls) _forget(playlistUrl);
  });
  hls.loadSource(playlistUrl);
  for (const oldest of [..._readyPlayers.keys()].slice(0, -_MOST_READY)) _forget(oldest);
}

export function takePlayer(HlsPlayer: typeof Hls, playlistUrl: string, startAtSeconds: number): Hls {
  const ready = _readyPlayers.get(playlistUrl);
  _readyPlayers.delete(playlistUrl);
  return ready ?? _createPlayer(HlsPlayer, startAtSeconds);
}

export function closePlayerOf(hls: Hls): void {
  if (Number.isFinite(hls.bandwidthEstimate)) {
    _internetBitsPerSecond = Math.min(_FASTEST_FIRST_GUESS_BITS, hls.bandwidthEstimate);
  }
  hls.destroy();
}

export function forgetReadyPlayers(): void {
  for (const playlistUrl of [..._readyPlayers.keys()]) _forget(playlistUrl);
}
