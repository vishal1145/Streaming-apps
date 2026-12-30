import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { env } from "@/core/config";
import { AppError } from "@/core/error-handling";
import { encodingStopped } from "./conversionErrors";
import { readTracks } from "./inspectVideo";
import { readPlaylistSegments } from "./readPlaylistSegments";
import { runProgram } from "./runProgram";
import type { EncodedVideo, EncodingRequest, PlaylistSegment } from "./types/conversion";

export const PLAYLIST_NAME = "index.m3u8";

const _FIRST_CHUNK_NAME = "start.mp4";
const _CHUNK_NAMES = "chunk-%05d.m4s";
const _CHUNK_SECONDS = 6;
const _KEY_FRAME_EVERY_SECONDS = 2;
const _PICTURE_QUALITY = 22;
const _BUFFER_SECONDS = 2;
const _BITS_PER_BYTE = 8;
const _MICROSECONDS = 1_000_000;
const _FULL_PERCENT = 100;
const _AUDIO_CODEC = "mp4a.40.2";
const _H264_HIGH_PROFILE = "avc1.6400";
const _USUAL_LEVEL = 40;
const _TIME_REACHED = /out_time_us=(?<microseconds>\d+)/gu;

function _encoderArguments({ sourcePath, source, plan }: EncodingRequest): string[] {
  const keyFrameEvery = Math.round(source.framesPerSecond * _KEY_FRAME_EVERY_SECONDS);
  const audio = source.hasAudio
    ? ["-map", "0:a:0", "-c:a", "aac", "-b:a", `${plan.audioKbps}k`, "-ac", "2", "-ar", "48000"]
    : [];
  return [
    ...["-hide_banner", "-nostdin", "-y", "-loglevel", "error", "-progress", "pipe:1"],
    ...["-i", sourcePath, "-map", "0:v:0", "-vf", `${plan.scaleFilter},format=yuv420p`],
    ...["-c:v", "libx264", "-preset", env.ENCODER_PRESET, "-profile:v", "high", "-crf", String(_PICTURE_QUALITY)],
    ...["-maxrate", `${plan.peakKbps}k`, "-bufsize", `${plan.peakKbps * _BUFFER_SECONDS}k`],
    ...["-g", String(keyFrameEvery), "-keyint_min", String(keyFrameEvery), "-sc_threshold", "0"],
    ...["-force_key_frames", `expr:gte(t,n_forced*${_KEY_FRAME_EVERY_SECONDS})`],
    ...audio,
    ...["-f", "hls", "-hls_time", String(_CHUNK_SECONDS), "-hls_playlist_type", "vod"],
    ...["-hls_segment_type", "fmp4", "-hls_flags", "independent_segments"],
    ...["-hls_fmp4_init_filename", _FIRST_CHUNK_NAME],
    ...["-hls_segment_filename", _CHUNK_NAMES, PLAYLIST_NAME],
  ];
}

function _percentReader({ source, onProgress }: EncodingRequest) {
  return function readPercent(text: string): void {
    const latest = [...text.matchAll(_TIME_REACHED)].at(-1)?.groups?.["microseconds"];
    if (latest === undefined || source.durationSeconds === 0) return;
    const share = Number(latest) / _MICROSECONDS / source.durationSeconds;
    onProgress(Math.min(_FULL_PERCENT, Math.round(share * _FULL_PERCENT)));
  };
}

function _bitsPerSecond({ sizeBytes, durationSeconds }: PlaylistSegment): number {
  return durationSeconds > 0 ? Math.ceil((sizeBytes * _BITS_PER_BYTE) / durationSeconds) : 0;
}

async function _describe(folder: string, hasAudio: boolean): Promise<EncodedVideo> {
  const segments = await readPlaylistSegments(folder, PLAYLIST_NAME);
  const { streams } = await readTracks(join(folder, PLAYLIST_NAME));
  const picture = streams.find((track) => track.codec_type === "video");
  const sizeBytes = segments.reduce((total, segment) => total + segment.sizeBytes, 0);
  const durationSeconds = segments.reduce((total, segment) => total + segment.durationSeconds, 0);
  const pictureCodec = `${_H264_HIGH_PROFILE}${(picture?.level ?? _USUAL_LEVEL).toString(16).padStart(2, "0")}`;

  return {
    widthPixels: picture?.width ?? 0,
    heightPixels: picture?.height ?? 0,
    codecs: hasAudio ? `${pictureCodec},${_AUDIO_CODEC}` : pictureCodec,
    peakBitsPerSecond: Math.max(...segments.map(_bitsPerSecond)),
    averageBitsPerSecond: _bitsPerSecond({ sizeBytes, durationSeconds }),
    sizeBytes,
  };
}

export async function encodeQuality(request: EncodingRequest): Promise<EncodedVideo> {
  await rm(request.outputFolder, { recursive: true, force: true });
  await mkdir(request.outputFolder, { recursive: true });
  try {
    await runProgram({
      program: env.FFMPEG_PATH,
      programArguments: _encoderArguments(request),
      workingFolder: request.outputFolder,
      onOutput: _percentReader(request),
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    const lastLine = error instanceof Error ? error.message.split("\n").at(-1) : undefined;
    throw encodingStopped(request.plan.name, lastLine ?? "no reason was given");
  }
  return _describe(request.outputFolder, request.source.hasAudio);
}
