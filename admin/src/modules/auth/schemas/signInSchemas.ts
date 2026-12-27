import * as zod from "zod";
import { SIGNED_IN_USER_SCHEMA } from "@/core/auth";

export const SIGN_IN_CODE_LENGTH = 6;

const _CODE_PATTERN = new RegExp(`^\\d{${SIGN_IN_CODE_LENGTH}}$`, "u");

export const EMAIL_FORM_SCHEMA = zod.object({
  email: zod.email("Enter a valid email address"),
});

export const CODE_FORM_SCHEMA = zod.object({
  code: zod.string().regex(_CODE_PATTERN, `Enter the ${SIGN_IN_CODE_LENGTH}-digit code`),
});

export const VERIFY_REPLY_SCHEMA = zod.object({
  user: SIGNED_IN_USER_SCHEMA,
});
