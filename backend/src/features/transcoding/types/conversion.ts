import type { CONVERSION_STEPS, QUALITY_HEIGHTS } from "@/shared/constants";
import type { SeekFrames } from "./previewFiles";

export type QualityHeight = (typeof QUALITY_HEIGHTS)[number];

export type ConversionStep = (typeof CONVERSION_STEPS)[number];

export type ConversionJobData = Readonly<{ jobId: string }>;

export type SourceVideo = Readonly<{
  widthPixels: number;
  heightPixels: number;
  durationSeconds: number;
  framesPerSecond: number;
  hasAudio: boolean;
}>;

export type EncodingPlan = Readonly<{
  step: ConversionStep;
  name: string;
  heightPixels: number;
  scaleFilter: string;
  peakKbps: number;
  audioKbps: number;
}>;

export type EncodingRequest = Readonly<{
  sourcePath: string;
  outputFolder: string;
  source: SourceVideo;
  plan: EncodingPlan;
  onProgress: (percent: number) => void;
}>;

export type EncodedVideo = Readonly<{
  widthPixels: number;
  heightPixels: number;
  codecs: string;
  peakBitsPerSecond: number;
  averageBitsPerSecond: number;
  sizeBytes: number;
}>;

export type PlaylistSegment = Readonly<{ durationSeconds: number; sizeBytes: number }>;

export type ConversionTicket = Readonly<{
  jobId: string;
  videoId: string;
  uploadId: string;
  sourcePath: string;
  finishedQualities: readonly number[];
}>;

export type FinishedQuality = Readonly<{
  qualityPixels: number;
  playlistPath: string;
  encoded: EncodedVideo;
  framesPerSecond: number;
}>;

export type FinishedVideo = Readonly<{
  videoId: string;
  uploadId: string;
  durationSeconds: number;
  qualities: readonly FinishedQuality[];
  seekFrames: SeekFrames | null;
}>;
