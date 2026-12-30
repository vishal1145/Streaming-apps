import * as zod from "zod";

export const TITLE_PARAMS_SCHEMA = zod.object({ titleId: zod.uuid() });

export const VIDEO_PARAMS_SCHEMA = zod.object({ videoId: zod.uuid() });

export const TITLE_ID_LIST_SCHEMA = zod.array(zod.string());

export const PLACE_LIST_SCHEMA = zod.array(
  zod.object({
    titleId: zod.string(),
    videoId: zod.string(),
    positionSeconds: zod.number(),
    durationSeconds: zod.number(),
    isFinished: zod.boolean(),
  }),
);
