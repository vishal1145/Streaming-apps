import * as zod from "zod";
import type { Env } from "@/core/config";
import { googleSignInFailed } from "./authErrors";
import type { GoogleIdentity } from "./interfaces/GoogleIdentity";

const _CONSENT_ADDRESS = "https://accounts.google.com/o/oauth2/v2/auth";
const _TOKEN_ADDRESS = "https://oauth2.googleapis.com/token";
const _PROFILE_ADDRESS = "https://openidconnect.googleapis.com/v1/userinfo";
const _ASKED_FOR = "openid email profile";
const _GOOGLE_USER_ID_FIELD = "sub";

const _TOKEN_REPLY_SCHEMA = zod.object({ access_token: zod.string().min(1) });

const _PROFILE_REPLY_SCHEMA = zod.object({
  [_GOOGLE_USER_ID_FIELD]: zod.string().min(1),
  email: zod.email(),
  email_verified: zod.boolean(),
  name: zod.string().min(1).optional(),
  picture: zod.url().optional(),
});

export const GOOGLE_CALLBACK_PATH = "/auth/google/callback";

async function _readJson<Schema extends zod.ZodType>(reply: Response, schema: Schema): Promise<zod.output<Schema>> {
  if (!reply.ok) throw googleSignInFailed();
  const parsed = schema.safeParse(await reply.json());
  if (!parsed.success) throw googleSignInFailed();
  return parsed.data;
}

export function createGoogleIdentity(env: Env): GoogleIdentity | null {
  const { GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret } = env;
  if (clientId === undefined || clientSecret === undefined) return null;
  const returnAddress = new URL(GOOGLE_CALLBACK_PATH, env.API_PUBLIC_URL).toString();

  return {
    consentUrl(state, codeChallenge) {
      const consent = new URL(_CONSENT_ADDRESS);
      consent.search = new URLSearchParams({
        client_id: clientId,
        redirect_uri: returnAddress,
        response_type: "code",
        scope: _ASKED_FOR,
        state,
        code_challenge: codeChallenge,
        code_challenge_method: "S256",
        prompt: "select_account",
      }).toString();
      return consent.toString();
    },

    async readProfile(authorizationCode, codeVerifier) {
      const tokenReply = await fetch(_TOKEN_ADDRESS, {
        method: "POST",
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          code: authorizationCode,
          code_verifier: codeVerifier,
          grant_type: "authorization_code",
          redirect_uri: returnAddress,
        }),
      });
      const { access_token: accessToken } = await _readJson(tokenReply, _TOKEN_REPLY_SCHEMA);
      const profileReply = await fetch(_PROFILE_ADDRESS, { headers: { Authorization: `Bearer ${accessToken}` } });
      const profile = await _readJson(profileReply, _PROFILE_REPLY_SCHEMA);

      return {
        googleUserId: profile[_GOOGLE_USER_ID_FIELD],
        email: profile.email.toLowerCase(),
        isEmailVerified: profile.email_verified,
        displayName: profile.name ?? null,
        avatarUrl: profile.picture ?? null,
      };
    },
  };
}
