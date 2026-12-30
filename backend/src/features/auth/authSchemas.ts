import * as zod from "zod";
import { ROLES } from "@/shared/constants";

const _LONGEST_EMAIL = 254;
const _LONGEST_GOOGLE_VALUE = 2048;
const _SIX_DIGITS = /^\d{6}$/u;
const _LONGEST_NEXT_PATH = 1024;
const _OWN_SITE_PATH = /^\/(?![/\\])[^\t\n\r]*$/u;

const _EMAIL_SCHEMA = zod.email().max(_LONGEST_EMAIL);

const _NEXT_PATH_SCHEMA = zod.string().max(_LONGEST_NEXT_PATH).regex(_OWN_SITE_PATH).optional();

export const REQUEST_CODE_BODY_SCHEMA = zod.object({ email: _EMAIL_SCHEMA });

export const VERIFY_CODE_BODY_SCHEMA = zod.object({ email: _EMAIL_SCHEMA, code: zod.string().regex(_SIX_DIGITS) });

export const USER_SCHEMA = zod.object({
  id: zod.string(),
  email: zod.string(),
  displayName: zod.string(),
  role: zod.enum(ROLES),
});

export const SIGN_IN_OPTIONS_SCHEMA = zod.object({ googleSignIn: zod.boolean(), emailSignIn: zod.boolean() });

export const GOOGLE_START_QUERY_SCHEMA = zod.object({
  destination: zod.enum(["web", "admin"]).default("web"),
  next: _NEXT_PATH_SCHEMA,
});

export const GOOGLE_CALLBACK_QUERY_SCHEMA = zod.object({
  code: zod.string().min(1).max(_LONGEST_GOOGLE_VALUE).optional(),
  state: zod.string().min(1).max(_LONGEST_GOOGLE_VALUE).optional(),
});

export const GOOGLE_TICKET_SCHEMA = zod.object({
  state: zod.string().min(1),
  codeVerifier: zod.string().min(1),
  destination: zod.enum(["web", "admin"]),
  next: _NEXT_PATH_SCHEMA,
});
