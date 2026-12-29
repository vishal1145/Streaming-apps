import { AUTH_ENDPOINTS } from "@/core/auth";
import type { SignedInUser } from "@/core/auth";
import { httpClient } from "@/core/http";
import { validateServerData } from "@/core/validation";
import { VERIFY_REPLY_SCHEMA } from "../schemas/signInSchemas";
import type { SignInCode } from "../types";

export async function requestSignInCode(email: string): Promise<void> {
  await httpClient.post(AUTH_ENDPOINTS.requestCode, { email });
}

export async function verifySignInCode(signInCode: SignInCode): Promise<SignedInUser> {
  const response = await httpClient.post(AUTH_ENDPOINTS.verifyCode, signInCode);
  return validateServerData(VERIFY_REPLY_SCHEMA, response.data).user;
}
