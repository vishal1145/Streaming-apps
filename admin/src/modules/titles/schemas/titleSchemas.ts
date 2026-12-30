import * as zod from "zod";

const _EARLIEST_YEAR = 1900;
const _LONGEST_SYNOPSIS = 300;
const _TITLE_KINDS = ["FILM", "SERIES", "SHORT"] as const;

const _NAME_SCHEMA = zod.string().trim().min(1, "Give the title a name first.");

export const NEW_TITLE_SCHEMA = zod.object({ name: _NAME_SCHEMA, kind: zod.enum(_TITLE_KINDS) });

export const TITLE_DETAILS_SCHEMA = zod.object({
  name: _NAME_SCHEMA,
  synopsis: zod.string().trim().max(_LONGEST_SYNOPSIS, "Keep it under 300 letters."),
  kind: zod.enum(_TITLE_KINDS),
  releaseYear: zod.coerce
    .number<string | number>("Enter a year.")
    .int("Enter a year.")
    .min(_EARLIEST_YEAR, "Enter a year after 1900."),
  language: zod.string().trim().min(1, "Enter the original language."),
  ageRating: zod.string(),
  category: zod.string(),
});

const _CLOCK_TIME = /^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/u;

function _secondsFromClock(clock: string): number {
  return clock.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

export const SCENE_SCHEMA = zod.object({
  name: zod.string().trim().min(1, "Name the scene first."),
  startsAt: zod.string().trim().regex(_CLOCK_TIME, "Write it like 1:24:00 or 24:00.").transform(_secondsFromClock),
});
