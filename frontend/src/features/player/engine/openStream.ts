import type Hls from "hls.js";
import type { OpenStream, StreamEvents, StreamQuality } from "../types/player";

const _HLS_TYPE = "application/vnd.apple.mpegurl";
const _WIDE_SCREEN = 16 / 9;
const _LINK_EXPIRED_STATUS = 403;
const _MOST_RECOVERIES = 4;
const _WAIT_BEFORE_RECOVERY_MS = 1500;
const _BUFFER_AHEAD_SECONDS = 30;
const _BUFFER_BEHIND_SECONDS = 30;
const _USUAL_HEIGHTS = [240, 360, 480, 720, 1080, 1440, 2160];

function _qualityLabel(width: number, height: number): string {
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  const comparable = Math.max(short, long / _WIDE_SCREEN);
  const closest = _USUAL_HEIGHTS.toSorted(
    (first, second) => Math.abs(first - comparable) - Math.abs(second - comparable),
  )[0];
  return `${closest}p`;
}

function _readQualities(hls: Hls): StreamQuality[] {
  return hls.levels.map(({ width, height }, level) => ({ level, label: _qualityLabel(width, height) })).reverse();
}

function _openNatively(videoElement: HTMLVideoElement, playlistUrl: string, events: StreamEvents): OpenStream {
  videoElement.src = playlistUrl;
  videoElement.addEventListener("error", events.onFailure, { once: true });
  return {
    chooseLevel: () => undefined,
    close() {
      videoElement.removeEventListener("error", events.onFailure);
      videoElement.removeAttribute("src");
      videoElement.load();
    },
  };
}

export async function openStream(
  videoElement: HTMLVideoElement,
  playlistUrl: string,
  startAtSeconds: number,
  events: StreamEvents,
): Promise<OpenStream> {
  const { default: HlsPlayer } = await import("hls.js");
  if (!HlsPlayer.isSupported()) {
    if (videoElement.canPlayType(_HLS_TYPE) === "") events.onFailure();
    return _openNatively(videoElement, playlistUrl, events);
  }

  const hls = new HlsPlayer({
    startPosition: startAtSeconds,
    capLevelToPlayerSize: true,
    maxBufferLength: _BUFFER_AHEAD_SECONDS,
    maxMaxBufferLength: _BUFFER_AHEAD_SECONDS,
    backBufferLength: _BUFFER_BEHIND_SECONDS,
  });
  let recoveries = 0;

  hls.on(HlsPlayer.Events.MANIFEST_PARSED, () => events.onQualities(_readQualities(hls)));
  hls.on(HlsPlayer.Events.LEVEL_SWITCHED, (_event, { level }) => events.onLevelChange(level));
  hls.on(HlsPlayer.Events.FRAG_BUFFERED, () => {
    recoveries = 0;
  });
  hls.on(HlsPlayer.Events.ERROR, function recoverWhenPossible(_event, problem) {
    if (!problem.fatal) return;
    if (problem.response?.code === _LINK_EXPIRED_STATUS) {
      events.onLinkExpired();
      return;
    }
    recoveries += 1;
    if (recoveries > _MOST_RECOVERIES) {
      events.onFailure();
      return;
    }
    if (problem.type === HlsPlayer.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
    else
      setTimeout(
        () => (hls.levels.length > 0 ? hls.startLoad() : hls.loadSource(playlistUrl)),
        _WAIT_BEFORE_RECOVERY_MS,
      );
  });

  hls.loadSource(playlistUrl);
  hls.attachMedia(videoElement);
  return {
    chooseLevel(level) {
      hls.nextLevel = level;
    },
    close: () => hls.destroy(),
  };
}
