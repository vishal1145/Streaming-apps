import type { AuthUser, NewGoogleUser, NewSession, NewSignInCode, NewUser, OpenSignInCode } from "../types/auth";

export interface AuthRepository {
  readonly replaceSignInCode: (code: NewSignInCode) => Promise<void>;
  readonly findOpenSignInCode: (email: string, now: Date) => Promise<OpenSignInCode | null>;
  readonly spendCodeAttempt: (codeId: string) => Promise<void>;
  readonly markCodeUsed: (codeId: string, now: Date) => Promise<boolean>;
  readonly findOrCreateUser: (user: NewUser) => Promise<AuthUser>;
  readonly findOrCreateGoogleUser: (user: NewGoogleUser) => Promise<AuthUser>;
  readonly createSession: (session: NewSession) => Promise<void>;
  readonly findSessionUser: (tokenHash: string, now: Date) => Promise<AuthUser | null>;
  readonly deleteSession: (tokenHash: string) => Promise<void>;
  readonly deleteExpired: (now: Date) => Promise<void>;
}
