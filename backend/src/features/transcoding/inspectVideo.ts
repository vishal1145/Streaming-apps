import * as zod from "zod";
import { env } from "@/core/config";
import { AppError } from "@/core/error-handling";
import { videoCouldNotBeRead, videoTrackMissing } from "./conversionErrors";
import { runProgram } from "./runProgram";
import type { SourceVideo } from "./types/conversion";

const _USUAL_FRAME_RATE = 25;
const _QUARTER_TURN = 90;
const _HALF_TURN = 180;

const _TRACK_SCHEMA = zod.object({
  codec_type: zod.string().optional(),
  width: zod.number().optional(),
  height: zod.number().optional(),
  avg_frame_rate: zod.string().optional(),
  level: zod.number().optional(),
  disposition: zod.object({ attached_pic: zod.number().optional() }).optional(),
  side_data_list: zod.array(zod.object({ rotation: zod.number().optional() })).optional(),
});

const _INSPECTION_SCHEMA = zod.object({
  streams: zod.array(_TRACK_SCHEMA).default([]),
  format: zod.object({ duration: zod.coerce.number().optional() }).default({}),
});

export async function readTracks(filePath: string): Promise<zod.infer<typeof _INSPECTION_SCHEMA>> {
  try {
    const report = await runProgram({
      program: env.FFPROBE_PATH,
      programArguments: ["-v", "error", "-print_format", "json", "-show_streams", "-show_format", filePath],
    });
    return _INSPECTION_SCHEMA.parse(JSON.parse(report));
  } catch (error) {
    throw error instanceof AppError ? error : videoCouldNotBeRead();
  }
}

function _framesPerSecond(fraction = ""): number {
  const [frames, seconds] = fraction.split("/").map(Number);
  return frames && seconds ? frames / seconds : _USUAL_FRAME_RATE;
}

export async function inspectVideo(filePath: string): Promise<SourceVideo> {
  const { streams, format } = await readTracks(filePath);
  const picture = streams.find((track) => track.codec_type === "video" && track.disposition?.attached_pic !== 1);
  if (!picture?.width || !picture.height) throw videoTrackMissing();

  const rotation = picture.side_data_list?.find((entry) => entry.rotation !== undefined)?.rotation ?? 0;
  const isTurnedSideways = Math.abs(rotation) % _HALF_TURN === _QUARTER_TURN;
  return {
    widthPixels: isTurnedSideways ? picture.height : picture.width,
    heightPixels: isTurnedSideways ? picture.width : picture.height,
    durationSeconds: format.duration ?? 0,
    framesPerSecond: _framesPerSecond(picture.avg_frame_rate),
    hasAudio: streams.some((track) => track.codec_type === "audio"),
  };
}
