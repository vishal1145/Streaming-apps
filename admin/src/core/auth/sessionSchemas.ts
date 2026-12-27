import * as zod from "zod";
import { USER_ROLES } from "@/core/rbac/roles";

export const SIGNED_IN_USER_SCHEMA = zod.object({
  id: zod.string().min(1),
  email: zod.email(),
  displayName: zod.string(),
  role: zod.enum(USER_ROLES),
});

export const SESSION_REPLY_SCHEMA = zod.object({
  user: SIGNED_IN_USER_SCHEMA.nullable(),
});
