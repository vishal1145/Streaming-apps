import { mkdir, rm } from "node:fs/promises";
import { dirname, join, posix } from "node:path";
import { env } from "@/core/config";
import { resolveInside, SEEK_FRAMES_FOLDER, SEEK_SHEET_NAMES, seekSheetName, videoFolder } from "@/core/storage";
import { readTracks } from "./inspectVideo";
import { runProgram } from "./runProgram";
import type { ConvertedVideo, SeekFrames } from "./types/previewFiles";

const _LONG_VIDEO_SECONDS = 600;
const _SECONDS_BETWEEN = 2;
const _SECONDS_BETWEEN_WHEN_LONG = 5;
const _LONGEST_SIDE_PIXELS = 240;
const _FRAMES_PER_ROW = 10;
const _ROWS_PER_SHEET = 10;
const _PICTURE_QUALITY = 4;
const _FIRST_SHEET = 1;
const _BRIGHTER_THAN_BLACK = 18;
const _BRIGHTNESS = "lavfi.signalstats.YAVG";

function _frameFilter(secondsBetween: number): string {
  const side = _LONGEST_SIDE_PIXELS;
  return [
    "signalstats",
    `metadata=mode=select:key=${_BRIGHTNESS}:value=${_BRIGHTER_THAN_BLACK}:function=greater`,
    `fps=1/${secondsBetween}:start_time=0:round=near`,
    "tpad=stop=-1:stop_mode=clone",
    `scale=${side}:${side}:force_original_aspect_ratio=decrease:force_divisible_by=2`,
    "setsar=1",
    `tile=${_FRAMES_PER_ROW}x${_ROWS_PER_SHEET}`,
  ].join(",");
}

export async function makeSeekFrames({ videoId, playlistPath, durationSeconds }: ConvertedVideo): Promise<SeekFrames> {
  const secondsBetween = durationSeconds < _LONG_VIDEO_SECONDS ? _SECONDS_BETWEEN : _SECONDS_BETWEEN_WHEN_LONG;
  const frameCount = Math.max(1, Math.floor(durationSeconds / secondsBetween));
  const sheetCount = Math.ceil(frameCount / (_FRAMES_PER_ROW * _ROWS_PER_SHEET));
  const uploadPath = posix.dirname(posix.dirname(playlistPath));
  const folderPath = posix.join(uploadPath, SEEK_FRAMES_FOLDER);
  const outputFolder = resolveInside(videoFolder(videoId), folderPath);
  const playlist = resolveInside(videoFolder(videoId), playlistPath);

  await rm(outputFolder, { recursive: true, force: true });
  await mkdir(outputFolder, { recursive: true });
  await runProgram({
    program: env.FFMPEG_PATH,
    programArguments: [
      ...["-hide_banner", "-nostdin", "-y", "-loglevel", "error", "-skip_frame", "nokey"],
      ...["-i", playlist, "-map", "0:v:0", "-vf", _frameFilter(secondsBetween), "-fps_mode", "passthrough"],
      ...["-frames:v", String(sheetCount), "-q:v", String(_PICTURE_QUALITY), join(outputFolder, SEEK_SHEET_NAMES)],
    ],
    workingFolder: dirname(playlist),
  });

  const { streams } = await readTracks(join(outputFolder, seekSheetName(_FIRST_SHEET)));
  return {
    folderPath,
    secondsBetween,
    frameCount,
    frameWidth: (streams[0]?.width ?? 0) / _FRAMES_PER_ROW,
    frameHeight: (streams[0]?.height ?? 0) / _ROWS_PER_SHEET,
    framesPerRow: _FRAMES_PER_ROW,
    framesPerSheet: _FRAMES_PER_ROW * _ROWS_PER_SHEET,
  };
}
