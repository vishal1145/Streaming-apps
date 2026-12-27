import type { SessionResolver } from "@/core/http";
import type { AuthUser, GoogleSignInStart, SignedIn } from "../types/auth";

export interface AuthService {
  readonly offersGoogleSignIn: boolean;
  readonly requestSignInCode: (email: string) => Promise<void>;
  readonly verifySignInCode: (email: string, code: string) => Promise<SignedIn>;
  readonly startGoogleSignIn: () => GoogleSignInStart;
  readonly finishGoogleSignIn: (authorizationCode: string, codeVerifier: string) => Promise<SignedIn>;
  readonly readSessionUser: (sessionToken: string) => Promise<AuthUser | null>;
  readonly resolveSession: SessionResolver;
  readonly signOut: (sessionToken: string) => Promise<void>;
  readonly removeExpired: () => Promise<void>;
}
