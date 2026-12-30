import { posix } from "node:path";
import { env } from "@/core/config";
import { HOVER_CLIP_NAME, resolveInside, videoFolder } from "@/core/storage";
import { runProgram } from "./runProgram";
import type { ConvertedVideo } from "./types/previewFiles";

const _CLIP_SECONDS = 20;
const _OPENING_SHARE = 0.1;
const _TALLEST_PIXELS = 720;
const _PICTURE_QUALITY = 24;
const _PEAK_KBPS = 2500;
const _BUFFER_KBPS = 5000;

export function clipStart(durationSeconds: number): number {
  const latestStart = Math.max(0, durationSeconds - _CLIP_SECONDS);
  return Math.min(latestStart, Math.round(durationSeconds * _OPENING_SHARE));
}

export async function makeHoverClip({ videoId, playlistPath, durationSeconds }: ConvertedVideo): Promise<string> {
  const clipPath = posix.join(posix.dirname(posix.dirname(playlistPath)), HOVER_CLIP_NAME);
  await runProgram({
    program: env.FFMPEG_PATH,
    programArguments: [
      ...["-hide_banner", "-nostdin", "-y", "-loglevel", "error"],
      ...["-ss", String(clipStart(durationSeconds)), "-i", resolveInside(videoFolder(videoId), playlistPath)],
      ...["-t", String(_CLIP_SECONDS), "-map", "0:v:0", "-an"],
      ...["-vf", `scale=-2:min(${_TALLEST_PIXELS}\\,ih),format=yuv420p`],
      ...["-c:v", "libx264", "-preset", env.ENCODER_PRESET, "-crf", String(_PICTURE_QUALITY)],
      ...["-maxrate", `${_PEAK_KBPS}k`, "-bufsize", `${_BUFFER_KBPS}k`, "-movflags", "+faststart"],
      resolveInside(videoFolder(videoId), clipPath),
    ],
  });
  return clipPath;
}
