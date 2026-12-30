import * as zod from "zod";

const _ROLE_SCHEMA = zod.enum(["ADMIN", "SUPER_ADMIN"]);

export const ADMIN_PARAMS_SCHEMA = zod.object({ adminId: zod.uuid() });

export const ADMIN_INVITE_SCHEMA = zod.object({ email: zod.email().toLowerCase(), role: _ROLE_SCHEMA });

export const ROLE_CHANGE_SCHEMA = zod.object({ role: _ROLE_SCHEMA });

export const ADMIN_LIST_SCHEMA = zod.array(
  zod.object({
    id: zod.string(),
    name: zod.string(),
    email: zod.string(),
    role: _ROLE_SCHEMA,
    lastSeenAt: zod.date().nullable(),
  }),
);
