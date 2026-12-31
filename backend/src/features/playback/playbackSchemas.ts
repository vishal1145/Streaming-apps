import * as zod from "zod";

const _LONGEST_LINK_PART = 200;
const _LONGEST_FILM_SECONDS = 86_400;

export const VIDEO_PARAMS_SCHEMA = zod.object({ videoId: zod.uuid() });

export const WATCH_SESSION_PARAMS_SCHEMA = zod.object({ sessionId: zod.uuid() });

export const BEAT_BODY_SCHEMA = zod.object({
  positionSeconds: zod.number().min(0).max(_LONGEST_FILM_SECONDS).transform(Math.floor),
});

const _SEEK_FRAMES_SCHEMA = zod.object({
  sheetUrls: zod.array(zod.string()),
  secondsBetween: zod.number().int(),
  frameCount: zod.number().int(),
  frameWidth: zod.number().int(),
  frameHeight: zod.number().int(),
  framesPerRow: zod.number().int(),
  framesPerSheet: zod.number().int(),
});

export const PREPARED_PLAYBACK_SCHEMA = zod.object({
  playlistUrl: zod.string(),
  resumeAtSeconds: zod.number().int(),
  scenes: zod.array(zod.object({ name: zod.string(), startsAtSeconds: zod.number().int() })),
  seekFrames: _SEEK_FRAMES_SCHEMA.nullable(),
});

export const PLAYBACK_SCHEMA = PREPARED_PLAYBACK_SCHEMA.extend({ watchSessionId: zod.string() });

const _SIGNATURE_SCHEMA = zod.string().max(_LONGEST_LINK_PART);

export const MEDIA_PARAMS_SCHEMA = zod.object({ signature: _SIGNATURE_SCHEMA, videoId: zod.uuid() });

export const SUBTITLE_PARAMS_SCHEMA = MEDIA_PARAMS_SCHEMA.extend({ subtitleId: zod.uuid() });

export const MEDIA_FILE_PARAMS_SCHEMA = MEDIA_PARAMS_SCHEMA.extend({ "*": zod.string().min(1) });
