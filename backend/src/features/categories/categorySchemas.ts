import * as zod from "zod";

const _LONGEST_NAME = 40;
const _MOST_CATEGORIES = 100;

export const CATEGORIES_BODY_SCHEMA = zod.object({
  categories: zod
    .array(zod.object({ id: zod.uuid(), name: zod.string().trim().min(1).max(_LONGEST_NAME) }))
    .max(_MOST_CATEGORIES),
});

export const CATEGORY_LIST_SCHEMA = zod.array(
  zod.object({ id: zod.string(), name: zod.string(), titleCount: zod.number() }),
);
