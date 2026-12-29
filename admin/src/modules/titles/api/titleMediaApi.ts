import type { Title } from "@/entities/title";
import { sampleReply } from "@/shared/lib/sampleReply";
import type { QualityState, Scene, Subtitle, TitleMedia, TitleVideo } from "../types/editor";

const _EPISODE_NAMES = ["The first crossing", "Dry well", "Moonwalkers", "The stranger", "Mirage", "Last light"];
const _TRAILER_SECONDS = 112;

const _SCENES = [
  { name: "Opening", share: 0 },
  { name: "The arrival", share: 0.16 },
  { name: "Something is off", share: 0.4 },
  { name: "No way back", share: 0.64 },
  { name: "The ending", share: 0.86 },
];

const _SUBTITLES: Subtitle[] = [
  { id: "en", language: "English", code: "en", lineCount: 1204 },
  { id: "hi", language: "Hindi", code: "hi", lineCount: 1198 },
  { id: "ar", language: "Arabic", code: "ar", lineCount: 1201 },
];

function _qualities(lowest: QualityState, middle: QualityState, highest: QualityState) {
  return { "480p": lowest, "720p": middle, "1080p": highest };
}

const _ALL_READY = _qualities("ready", "ready", "ready");

function _qualitiesOf(title: Title) {
  if (title.status === "FAILED") return _qualities("failed", "waiting", "waiting");
  if (title.status === "CONVERTING") return _qualities("converting", "waiting", "waiting");
  return _ALL_READY;
}

function _mainVideo(title: Title): TitleVideo {
  const isBroken = title.status === "FAILED";
  return {
    id: `${title.id}-main`,
    name: title.name,
    note: isBroken ? "The audio track could not be read." : `${title.language} audio`,
    isTrailer: false,
    runtimeSeconds: title.runtimeSeconds ?? 0,
    qualities: _qualitiesOf(title),
  };
}

function _episodes(title: Title): TitleVideo[] {
  return Array.from({ length: title.videoCount }, (_, position) => ({
    id: `${title.id}-episode-${position + 1}`,
    name: _EPISODE_NAMES[position] ?? `Episode ${position + 1}`,
    note: `Episode ${position + 1}`,
    isTrailer: false,
    runtimeSeconds: (title.runtimeSeconds ?? 0) + position * 180,
    qualities: position === title.videoCount - 1 ? _qualities("ready", "converting", "waiting") : _ALL_READY,
  }));
}

function _trailer(title: Title): TitleVideo {
  return {
    id: `${title.id}-trailer`,
    name: "Official trailer",
    note: "Plays on hover in the viewer app",
    isTrailer: true,
    runtimeSeconds: _TRAILER_SECONDS,
    qualities: _ALL_READY,
  };
}

function _videosOf(title: Title): TitleVideo[] {
  if (title.videoCount === 0) return [];
  if (title.kind === "SERIES") return [..._episodes(title), _trailer(title)];
  return title.videoCount > 1 ? [_mainVideo(title), _trailer(title)] : [_mainVideo(title)];
}

function _scenesOf(title: Title): Scene[] {
  return _SCENES.map(({ name, share }) => ({
    id: name,
    name,
    startsAtSeconds: Math.round((title.runtimeSeconds ?? 0) * share),
  }));
}

export function fetchTitleMedia(title: Title): Promise<TitleMedia> {
  const hasVideo = title.videoCount > 0;
  return sampleReply({
    videos: _videosOf(title),
    subtitles: hasVideo ? _SUBTITLES : [],
    scenes: hasVideo ? _scenesOf(title) : [],
  });
}
