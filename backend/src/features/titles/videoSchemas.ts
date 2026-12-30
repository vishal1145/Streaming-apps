import * as zod from "zod";
import { TITLE_PARAMS_SCHEMA } from "./titleSchemas";

const _LONGEST_NAME = 120;
const _MOST_SCENES = 50;
const _LANGUAGE_CODE = /^[a-z]{2,3}(-[A-Za-z]{2,4})?$/u;

export const TITLE_VIDEOS_PARAMS_SCHEMA = TITLE_PARAMS_SCHEMA;

export const VIDEO_PARAMS_SCHEMA = zod.object({ videoId: zod.uuid() });

export const VIDEO_CHANGE_SCHEMA = zod
  .object({
    name: zod.string().trim().min(1).max(_LONGEST_NAME),
    episodeNumber: zod.number().int().positive(),
  })
  .partial();

export const SCENES_BODY_SCHEMA = zod.object({
  scenes: zod
    .array(
      zod.object({
        name: zod.string().trim().min(1).max(_LONGEST_NAME),
        startsAtSeconds: zod.number().int().nonnegative(),
      }),
    )
    .max(_MOST_SCENES),
});

export const SUBTITLE_PARAMS_SCHEMA = VIDEO_PARAMS_SCHEMA.extend({ language: zod.string().regex(_LANGUAGE_CODE) });

export const SUBTITLE_QUERY_SCHEMA = zod.object({ label: zod.string().trim().min(1).max(_LONGEST_NAME) });

export const VIDEO_LIST_SCHEMA = zod.array(
  zod.object({
    id: zod.string(),
    kind: zod.enum(["FEATURE", "EPISODE", "TRAILER"]),
    name: zod.string(),
    durationSeconds: zod.number(),
    status: zod.enum(["WAITING_FOR_FILE", "PROCESSING", "READY", "FAILED"]),
    isConverting: zod.boolean(),
    readyQualities: zod.array(zod.number()),
    problem: zod.string().nullable(),
    subtitles: zod.array(zod.object({ id: zod.string(), language: zod.string(), label: zod.string() })),
    scenes: zod.array(zod.object({ id: zod.string(), name: zod.string(), startsAtSeconds: zod.number() })),
  }),
);
