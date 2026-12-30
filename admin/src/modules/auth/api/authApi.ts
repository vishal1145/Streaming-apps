import type { SignedInUser } from "@/core/auth";
import { api } from "@/core/http";
import type { SignInCode } from "../types";

export function requestSignInCode(email: string): Promise<void> {
  return api.post("/auth/email/request-code", { body: { email } });
}

export function verifySignInCode(signInCode: SignInCode): Promise<SignedInUser> {
  return api.post("/auth/email/verify-code", { body: signInCode });
}
