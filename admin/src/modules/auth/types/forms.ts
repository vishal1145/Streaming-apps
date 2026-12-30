import type * as zod from "zod";
import type { BodyOf } from "@/core/http";
import type { CODE_FORM_SCHEMA, EMAIL_FORM_SCHEMA } from "../schemas/signInSchemas";

export type EmailForm = zod.infer<typeof EMAIL_FORM_SCHEMA>;

export type CodeForm = zod.infer<typeof CODE_FORM_SCHEMA>;

export type SignInCode = BodyOf<"/auth/email/verify-code", "post">;
