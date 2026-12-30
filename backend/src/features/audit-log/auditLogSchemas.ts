import * as zod from "zod";

export const AUDIT_ENTRY_SCHEMA = zod.object({
  id: zod.string(),
  adminName: zod.string(),
  action: zod.string(),
  subject: zod.string(),
  at: zod.date(),
});
