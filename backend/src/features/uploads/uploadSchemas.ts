import * as zod from "zod";
import { CONVERSION_STEPS } from "@/shared/constants";

const _LONGEST_FILE_NAME = 255;
const _LARGEST_FILE_BYTES = 64_424_509_440;
const _VIDEO_FILE_NAME = /\.(mp4|mov|mkv|m4v|webm)$/iu;

export const UPLOAD_PARAMS_SCHEMA = zod.object({ uploadId: zod.uuid() });

export const NEW_UPLOAD_SCHEMA = zod.object({
  titleId: zod.uuid(),
  videoKind: zod.enum(["FEATURE", "EPISODE", "TRAILER"]),
  episodeNumber: zod.number().int().positive().optional(),
  fileName: zod.string().trim().max(_LONGEST_FILE_NAME).regex(_VIDEO_FILE_NAME, "Use an MP4, MOV, MKV or WebM file."),
  sizeBytes: zod.number().int().positive().max(_LARGEST_FILE_BYTES),
});

export const UPLOAD_STARTED_SCHEMA = zod.object({ uploadId: zod.string() });

export const UPLOAD_LIST_SCHEMA = zod.array(
  zod.object({
    id: zod.string(),
    jobId: zod.string().nullable(),
    titleName: zod.string(),
    videoName: zod.string(),
    backdropUrl: zod.string().nullable(),
    fileName: zod.string(),
    sizeBytes: zod.number(),
    receivedBytes: zod.number(),
    stage: zod.enum(["RECEIVING", "QUEUED", "RUNNING", "DONE", "FAILED"]),
    currentStep: zod.enum(CONVERSION_STEPS).nullable(),
    progressPercent: zod.number(),
    problem: zod.string().nullable(),
    finishedAt: zod.date().nullable(),
  }),
);
