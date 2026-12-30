import type { SessionIdentity } from "@/core/http";

export type WatchDevice = "PHONE" | "TABLET" | "COMPUTER" | "TV";

export type StreamQuality = Readonly<{
  qualityPixels: number;
  widthPixels: number;
  heightPixels: number;
  bitrateKbps: number;
  averageKbps: number;
  framesPerSecond: number;
  codecs: string;
  playlistPath: string;
}>;

export type StreamSubtitle = Readonly<{ id: string; language: string; label: string }>;

export type StoredSeekFrames = Readonly<{
  folderPath: string;
  secondsBetween: number;
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
  framesPerRow: number;
  framesPerSheet: number;
}>;

export type PlayableVideo = Readonly<{
  id: string;
  durationSeconds: number;
  needsAccount: boolean;
  isTitleLive: boolean;
  isReady: boolean;
  scenes: readonly { name: string; startsAtSeconds: number }[];
  seekFrames: StoredSeekFrames | null;
}>;

export type Viewer = Readonly<{ session: SessionIdentity | null; country: string | null; device: WatchDevice }>;

export type NewWatchSession = Readonly<{
  videoId: string;
  userId: string | null;
  country: string | null;
  device: WatchDevice;
}>;

export type OpenWatchSession = Readonly<{
  id: string;
  videoId: string;
  userId: string | null;
  lastBeatAt: Date;
  video: { durationSeconds: number };
}>;
