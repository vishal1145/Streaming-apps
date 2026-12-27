import type { GoogleProfile } from "../types/auth";

export interface GoogleIdentity {
  readonly consentUrl: (state: string, codeChallenge: string) => string;
  readonly readProfile: (authorizationCode: string, codeVerifier: string) => Promise<GoogleProfile>;
}
