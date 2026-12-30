import * as zod from "zod";

const _LONGEST_NAME = 60;
const _MOST_ROWS = 40;
const _MOST_TITLES = 60;

const _HOME_ROW_SCHEMA = zod.object({
  id: zod.uuid(),
  name: zod.string().trim().min(1).max(_LONGEST_NAME),
  kind: zod.enum(["FEATURED", "HAND_PICKED", "CATEGORY", "TRENDING", "NEWEST", "CONTINUE_WATCHING"]),
  isVisible: zod.boolean(),
  titleIds: zod.array(zod.uuid()).max(_MOST_TITLES),
});

export const HOME_ROW_LIST_SCHEMA = zod.array(_HOME_ROW_SCHEMA);

export const HOME_ROWS_BODY_SCHEMA = zod.object({ rows: HOME_ROW_LIST_SCHEMA.max(_MOST_ROWS) });
