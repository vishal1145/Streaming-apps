import { AUTH_ENDPOINTS } from "@/core/auth";
import type { Viewer } from "@/core/auth";
import { httpClient } from "@/core/http";
import { validateServerData } from "@/core/validation";
import { SIGN_IN_OPTIONS_SCHEMA, SIGNED_IN_REPLY_SCHEMA } from "../schemas/signInSchemas";
import type { SignInCode, SignInOptions } from "../types/props";

export async function requestSignInCode(email: string): Promise<void> {
  await httpClient.post(AUTH_ENDPOINTS.requestCode, { body: { email } });
}

export async function verifySignInCode(signInCode: SignInCode): Promise<Viewer> {
  const reply = await httpClient.post(AUTH_ENDPOINTS.verifyCode, { body: signInCode });
  return validateServerData(SIGNED_IN_REPLY_SCHEMA, reply).user;
}

export async function fetchSignInOptions(): Promise<SignInOptions> {
  const reply = await httpClient.get(AUTH_ENDPOINTS.options);
  return validateServerData(SIGN_IN_OPTIONS_SCHEMA, reply);
}
