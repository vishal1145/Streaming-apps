import type { BodyOf, DataOf } from "@/core/http";

export type SignInStage = "email" | "code";

export type SignInCode = BodyOf<"/auth/email/verify-code", "post">;

export type SignInOptions = DataOf<"/auth/options">;
