import * as zod from "zod";

const _WATCHED_TITLE_SCHEMA = zod.object({
  titleId: zod.string(),
  name: zod.string(),
  backdropUrl: zod.string().nullable(),
  count: zod.number(),
});

const _SHARES_SCHEMA = zod.array(zod.object({ name: zod.string(), percent: zod.number() }));

const _FIGURE_SCHEMA = zod.object({ value: zod.number(), changePercent: zod.number().nullable() });

export const TODAY_SCHEMA = zod.object({
  viewsPerHour: zod.array(zod.number()),
  viewsChangePercent: zod.number().nullable(),
  watchHours: zod.number(),
  plannedWatchHours: zod.number(),
  usedBytes: zod.number(),
  totalBytes: zod.number(),
  failedJobCount: zod.number(),
  reportedCommentCount: zod.number(),
  draftCount: zod.number(),
  topTitles: zod.array(_WATCHED_TITLE_SCHEMA),
});

export const WATCHED_TITLE_LIST_SCHEMA = zod.array(_WATCHED_TITLE_SCHEMA);

export const REPORT_QUERY_SCHEMA = zod.object({ days: zod.enum(["7", "30", "90"]).transform(Number) });

export const REPORT_SCHEMA = zod.object({
  views: _FIGURE_SCHEMA,
  watchHours: _FIGURE_SCHEMA,
  people: _FIGURE_SCHEMA,
  averageMinutes: _FIGURE_SCHEMA,
  viewsPerDay: zod.array(zod.number()),
  byCountry: _SHARES_SCHEMA,
  byDevice: _SHARES_SCHEMA,
});
