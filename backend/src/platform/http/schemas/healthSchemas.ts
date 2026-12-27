import * as zod from "zod";

export const HEALTH_REPLY_SCHEMA = zod.object({
  status: zod.literal("ok"),
  uptimeSeconds: zod.number().int().nonnegative(),
});
