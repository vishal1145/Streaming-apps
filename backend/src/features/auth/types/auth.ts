import type { Role } from "@/shared/types";

export type AuthUser = Readonly<{
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  role: Role;
  isBlocked: boolean;
}>;

export type NewUser = Readonly<{ email: string; displayName: string; role: Role }>;

export type NewSignInCode = Readonly<{ email: string; codeHash: string; attemptsLeft: number; expiresAt: Date }>;

export type OpenSignInCode = Readonly<{ id: string; codeHash: string; attemptsLeft: number; createdAt: Date }>;

export type NewSession = Readonly<{ userId: string; tokenHash: string; expiresAt: Date }>;

export type SignedIn = Readonly<{ user: AuthUser; sessionToken: string }>;

export type GoogleProfile = Readonly<{
  googleUserId: string;
  email: string;
  isEmailVerified: boolean;
  displayName: string | null;
  avatarUrl: string | null;
}>;

export type NewGoogleUser = Readonly<{
  googleUserId: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  role: Role;
}>;

export type GoogleSignInStart = Readonly<{ consentUrl: string; state: string; codeVerifier: string }>;

export type SignInDestination = "web" | "admin";

export type GoogleSignInTicket = Readonly<{
  state: string;
  codeVerifier: string;
  destination: SignInDestination;
  next?: string | undefined;
}>;
