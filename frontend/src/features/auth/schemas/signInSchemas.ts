import * as zod from "zod";

const _SIX_DIGITS = /^\d{6}$/u;

export const EMAIL_SCHEMA = zod.email("Enter a valid email address.");

export const SIGN_IN_CODE_SCHEMA = zod.string().regex(_SIX_DIGITS, "Enter the six digits from the mail.");
