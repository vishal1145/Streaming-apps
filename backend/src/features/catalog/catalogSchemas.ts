import * as zod from "zod";
import { PAGE_QUERY_SCHEMA } from "@/core/http";

const _LONGEST_TEXT = 100;
const _FILTER_SCHEMA = zod.string().trim().min(1).max(_LONGEST_TEXT).optional();
const _KIND_SCHEMA = zod.enum(["FILM", "SERIES", "SHORT"]);

export const SLUG_PARAMS_SCHEMA = zod.object({
  slug: zod
    .string()
    .min(1)
    .max(_LONGEST_TEXT * 2),
});

export const TITLES_QUERY_SCHEMA = PAGE_QUERY_SCHEMA.extend({
  search: _FILTER_SCHEMA,
  kind: _KIND_SCHEMA.optional(),
  category: _FILTER_SCHEMA,
  language: _FILTER_SCHEMA,
});

const _VIDEO_SCHEMA = zod.object({
  id: zod.string(),
  kind: zod.enum(["FEATURE", "EPISODE", "TRAILER"]),
  name: zod.string(),
  episodeNumber: zod.number().nullable(),
  durationSeconds: zod.number(),
  needsAccount: zod.boolean(),
  subtitleLanguages: zod.array(zod.string()),
});

export const CATALOG_TITLE_SCHEMA = zod.object({
  id: zod.string(),
  slug: zod.string(),
  name: zod.string(),
  kind: _KIND_SCHEMA,
  openingLine: zod.string(),
  language: zod.string(),
  themeColor: zod.string(),
  posterUrl: zod.string().nullable(),
  backdropUrl: zod.string().nullable(),
  posterFocusPercent: zod.number(),
  category: zod.string().nullable(),
  videos: zod.array(_VIDEO_SCHEMA),
});

export const CATALOG_ROW_LIST_SCHEMA = zod.array(
  zod.object({
    id: zod.string(),
    name: zod.string(),
    kind: zod.enum(["FEATURED", "HAND_PICKED", "CATEGORY", "TRENDING", "NEWEST", "CONTINUE_WATCHING"]),
    titleIds: zod.array(zod.string()),
  }),
);
