import * as zod from "zod";

const _LONGEST_NAME = 40;

export const NEW_CATEGORY_SCHEMA = zod.object({
  name: zod.string().trim().min(1, "Type a name first.").max(_LONGEST_NAME, "Keep it under 40 letters."),
});
