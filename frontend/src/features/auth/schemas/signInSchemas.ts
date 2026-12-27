import * as zod from "zod";
import { VIEWER_SCHEMA } from "@/core/auth";

const _SIX_DIGITS = /^\d{6}$/u;

export const EMAIL_SCHEMA = zod.email("Enter a valid email address.");

export const SIGN_IN_CODE_SCHEMA = zod.string().regex(_SIX_DIGITS, "Enter the six digits from the mail.");

export const SIGNED_IN_REPLY_SCHEMA = zod.object({ user: VIEWER_SCHEMA });

export const SIGN_IN_OPTIONS_SCHEMA = zod.object({ googleSignIn: zod.boolean() });
