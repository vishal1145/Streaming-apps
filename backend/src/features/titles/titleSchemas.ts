import * as zod from "zod";

const _LONGEST_NAME = 120;
const _LONGEST_SYNOPSIS = 300;
const _LONGEST_WORD = 60;
const _EARLIEST_YEAR = 1900;
const _LATEST_YEAR = 2100;
const _HIGHEST_PERCENT = 100;
const _COLOR = /^#[\da-f]{6}$/iu;
const _KIND_SCHEMA = zod.enum(["FILM", "SERIES", "SHORT"]);
const _NAME_SCHEMA = zod.string().trim().min(1).max(_LONGEST_NAME);
const _WORD_SCHEMA = zod.string().trim().min(1).max(_LONGEST_WORD);

export const TITLE_PARAMS_SCHEMA = zod.object({ titleId: zod.uuid() });

export const NEW_TITLE_SCHEMA = zod.object({ name: _NAME_SCHEMA, kind: _KIND_SCHEMA });

export const TITLE_CHANGE_SCHEMA = zod
  .object({
    name: _NAME_SCHEMA,
    kind: _KIND_SCHEMA,
    status: zod.enum(["PUBLISHED", "DRAFT", "ARCHIVED"]),
    openingLine: zod.string().trim().max(_LONGEST_SYNOPSIS),
    synopsis: zod.string().trim().max(_LONGEST_SYNOPSIS),
    language: _WORD_SCHEMA,
    category: _WORD_SCHEMA,
    ageRating: _WORD_SCHEMA,
    releaseYear: zod.number().int().min(_EARLIEST_YEAR).max(_LATEST_YEAR),
    themeColor: zod.string().regex(_COLOR),
    posterFocusPercent: zod.number().int().min(0).max(_HIGHEST_PERCENT),
  })
  .partial();

export const TITLE_CREATED_SCHEMA = zod.object({ id: zod.string() });

export const TITLE_SCHEMA = zod.object({
  id: zod.string(),
  name: zod.string(),
  kind: _KIND_SCHEMA,
  status: zod.enum(["PUBLISHED", "DRAFT", "CONVERTING", "FAILED", "ARCHIVED"]),
  synopsis: zod.string(),
  language: zod.string(),
  category: zod.string().nullable(),
  ageRating: zod.string(),
  releaseYear: zod.number().nullable(),
  themeColor: zod.string(),
  posterUrl: zod.string().nullable(),
  backdropUrl: zod.string().nullable(),
  videoCount: zod.number(),
  runtimeSeconds: zod.number().nullable(),
  viewCount: zod.number(),
  likeCount: zod.number(),
  commentCount: zod.number(),
  updatedAt: zod.date(),
});

export const TITLE_LIST_SCHEMA = zod.array(TITLE_SCHEMA);

export const ARTWORK_PARAMS_SCHEMA = TITLE_PARAMS_SCHEMA.extend({ kind: zod.enum(["poster", "backdrop"]) });
