import {
  codeChallengeOf,
  createSecretToken,
  createSignInCode,
  daysInSeconds,
  hasExpired,
  hashSecret,
  matchesSecretHash,
  secondsFromNow,
} from "@/shared/lib";
import type { Role } from "@/shared/types";
import { accountBlocked, googleEmailNotVerified, googleSignInNotSetUp, signInCodeNotValid } from "./authErrors";
import type { AuthService } from "./interfaces/AuthService";
import type { GoogleIdentity } from "./interfaces/GoogleIdentity";
import type { AuthUser, GoogleSignInStart, SignedIn } from "./types/auth";
import type { AuthDependencies } from "./types/dependencies";

const _CODE_WORKS_FOR_SECONDS = 600;
const _CODE_WORKS_FOR_MINUTES = _CODE_WORKS_FOR_SECONDS / 60;
const _ATTEMPTS_PER_CODE = 5;
const _SECONDS_BETWEEN_CODES = 60;
const _MAIL_SUBJECT = "Your Kissa sign-in code";

function _normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function _nameFromEmail(email: string): string {
  return email.split("@")[0] ?? email;
}

function _mailText(code: string): string {
  return `Your Kissa sign-in code is ${code}. It works for ${_CODE_WORKS_FOR_MINUTES} minutes. If you did not ask for it, you can ignore this mail.`;
}

function _secretOf(email: string, code: string): string {
  return `${email}:${code}`;
}

export function createAuthService({
  env,
  repository,
  mailer,
  googleIdentity,
  readClock = () => new Date(),
}: AuthDependencies): AuthService {
  const signingKey = env.SESSION_SECRET;

  function roleAtSignIn(email: string): Role {
    return email === env.SUPER_ADMIN_EMAIL ? "SUPER_ADMIN" : "VIEWER";
  }

  function googleOrRefuse(): GoogleIdentity {
    if (googleIdentity === null) throw googleSignInNotSetUp();
    return googleIdentity;
  }

  async function startSession(user: AuthUser): Promise<SignedIn> {
    if (user.isBlocked) throw accountBlocked();
    const sessionToken = createSecretToken();
    await repository.createSession({
      userId: user.id,
      tokenHash: hashSecret(sessionToken, signingKey),
      expiresAt: secondsFromNow(daysInSeconds(env.SESSION_DAYS), readClock()),
    });
    return { user, sessionToken };
  }

  async function requestSignInCode(typedEmail: string): Promise<void> {
    const email = _normalizeEmail(typedEmail);
    const now = readClock();
    const openCode = await repository.findOpenSignInCode(email, now);
    const askedMomentsAgo =
      openCode !== null && !hasExpired(secondsFromNow(_SECONDS_BETWEEN_CODES, openCode.createdAt), now);
    if (askedMomentsAgo) return;

    const code = createSignInCode();
    await repository.replaceSignInCode({
      email,
      codeHash: hashSecret(_secretOf(email, code), signingKey),
      attemptsLeft: _ATTEMPTS_PER_CODE,
      expiresAt: secondsFromNow(_CODE_WORKS_FOR_SECONDS, now),
    });
    await mailer.send({ to: email, subject: _MAIL_SUBJECT, text: _mailText(code) });
  }

  async function verifySignInCode(typedEmail: string, code: string): Promise<SignedIn> {
    const email = _normalizeEmail(typedEmail);
    const now = readClock();
    const openCode = await repository.findOpenSignInCode(email, now);
    if (openCode === null || openCode.attemptsLeft <= 0) throw signInCodeNotValid();

    if (!matchesSecretHash(_secretOf(email, code), openCode.codeHash, signingKey)) {
      await repository.spendCodeAttempt(openCode.id);
      throw signInCodeNotValid();
    }
    const wasUnused = await repository.markCodeUsed(openCode.id, now);
    if (!wasUnused) throw signInCodeNotValid();

    const user = await repository.findOrCreateUser({
      email,
      displayName: _nameFromEmail(email),
      role: roleAtSignIn(email),
    });
    return startSession(user);
  }

  function startGoogleSignIn(): GoogleSignInStart {
    const state = createSecretToken();
    const codeVerifier = createSecretToken();
    return { consentUrl: googleOrRefuse().consentUrl(state, codeChallengeOf(codeVerifier)), state, codeVerifier };
  }

  async function finishGoogleSignIn(authorizationCode: string, codeVerifier: string): Promise<SignedIn> {
    const profile = await googleOrRefuse().readProfile(authorizationCode, codeVerifier);
    if (!profile.isEmailVerified) throw googleEmailNotVerified();

    const user = await repository.findOrCreateGoogleUser({
      googleUserId: profile.googleUserId,
      email: profile.email,
      displayName: profile.displayName ?? _nameFromEmail(profile.email),
      avatarUrl: profile.avatarUrl,
      role: roleAtSignIn(profile.email),
    });
    return startSession(user);
  }

  async function readSessionUser(sessionToken: string): Promise<AuthUser | null> {
    const user = await repository.findSessionUser(hashSecret(sessionToken, signingKey), readClock());
    return user === null || user.isBlocked ? null : user;
  }

  async function resolveSession(sessionToken: string) {
    const user = await readSessionUser(sessionToken);
    return user === null ? null : { userId: user.id, role: user.role };
  }

  async function signOut(sessionToken: string): Promise<void> {
    await repository.deleteSession(hashSecret(sessionToken, signingKey));
  }

  async function removeExpired(): Promise<void> {
    await repository.deleteExpired(readClock());
  }

  return {
    offersGoogleSignIn: googleIdentity !== null,
    requestSignInCode,
    verifySignInCode,
    startGoogleSignIn,
    finishGoogleSignIn,
    readSessionUser,
    resolveSession,
    signOut,
    removeExpired,
  };
}
