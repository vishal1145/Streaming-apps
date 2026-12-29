import * as zod from "zod";

export const ADMIN_INVITE_SCHEMA = zod.object({
  email: zod.email("Enter a valid email address."),
  role: zod.enum(["ADMIN", "SUPER_ADMIN"]),
});
