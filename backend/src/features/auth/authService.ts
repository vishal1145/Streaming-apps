import { env } from "@/core/config";
import type { SessionIdentity } from "@/core/http";
import { sendMail } from "@/core/mail";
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
import { accountBlocked, googleEmailNotVerified, signInCodeNotValid } from "./authErrors";
import { googleConsentUrl, readGoogleProfile } from "./authGoogle";
import * as authRepository from "./authRepository";
import type { AuthUser, GoogleSignInStart, SignedIn } from "./types/auth";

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

function _hash(secret: string): string {
  return hashSecret(secret, env.SESSION_SECRET);
}

function _roleAtSignIn(email: string): Role {
  return email === env.SUPER_ADMIN_EMAIL ? "SUPER_ADMIN" : "VIEWER";
}

async function _startSession(user: AuthUser): Promise<SignedIn> {
  if (user.isBlocked) throw accountBlocked();
  const sessionToken = createSecretToken();
  await authRepository.createSession({
    userId: user.id,
    tokenHash: _hash(sessionToken),
    expiresAt: secondsFromNow(daysInSeconds(env.SESSION_DAYS)),
  });
  return { user, sessionToken };
}

export async function requestSignInCode(typedEmail: string): Promise<void> {
  const email = _normalizeEmail(typedEmail);
  const openCode = await authRepository.findOpenSignInCode(email);
  const askedMomentsAgo = openCode !== null && !hasExpired(secondsFromNow(_SECONDS_BETWEEN_CODES, openCode.createdAt));
  if (askedMomentsAgo) return;

  const code = createSignInCode();
  await authRepository.replaceSignInCode({
    email,
    codeHash: _hash(_secretOf(email, code)),
    attemptsLeft: _ATTEMPTS_PER_CODE,
    expiresAt: secondsFromNow(_CODE_WORKS_FOR_SECONDS),
  });
  await sendMail({ to: email, subject: _MAIL_SUBJECT, text: _mailText(code) });
}

export async function verifySignInCode(typedEmail: string, code: string): Promise<SignedIn> {
  const email = _normalizeEmail(typedEmail);
  const openCode = await authRepository.findOpenSignInCode(email);
  if (openCode === null || openCode.attemptsLeft <= 0) throw signInCodeNotValid();

  if (!matchesSecretHash(_secretOf(email, code), openCode.codeHash, env.SESSION_SECRET)) {
    await authRepository.spendCodeAttempt(openCode.id);
    throw signInCodeNotValid();
  }
  const wasUnused = await authRepository.markCodeUsed(openCode.id);
  if (!wasUnused) throw signInCodeNotValid();

  const user = await authRepository.findOrCreateUser({
    email,
    displayName: _nameFromEmail(email),
    role: _roleAtSignIn(email),
  });
  return _startSession(user);
}

export function startGoogleSignIn(): GoogleSignInStart {
  const state = createSecretToken();
  const codeVerifier = createSecretToken();
  return { consentUrl: googleConsentUrl(state, codeChallengeOf(codeVerifier)), state, codeVerifier };
}

export async function finishGoogleSignIn(authorizationCode: string, codeVerifier: string): Promise<SignedIn> {
  const profile = await readGoogleProfile(authorizationCode, codeVerifier);
  if (!profile.isEmailVerified) throw googleEmailNotVerified();

  const user = await authRepository.findOrCreateGoogleUser({
    googleUserId: profile.googleUserId,
    email: profile.email,
    displayName: profile.displayName ?? _nameFromEmail(profile.email),
    avatarUrl: profile.avatarUrl,
    role: _roleAtSignIn(profile.email),
  });
  return _startSession(user);
}

export async function readSessionUser(sessionToken: string): Promise<AuthUser | null> {
  const user = await authRepository.findSessionUser(_hash(sessionToken));
  return user === null || user.isBlocked ? null : user;
}

export async function readCurrentUser(sessionToken: string): Promise<AuthUser | null> {
  const user = await readSessionUser(sessionToken);
  if (user !== null) await authRepository.noteSeen(user.id);
  return user;
}

export async function findCaller(sessionToken: string): Promise<SessionIdentity | null> {
  const user = await readSessionUser(sessionToken);
  return user === null ? null : { userId: user.id, role: user.role };
}

export async function signOut(sessionToken: string): Promise<void> {
  await authRepository.deleteSession(_hash(sessionToken));
}

export async function removeExpiredSignIns(): Promise<void> {
  await authRepository.deleteExpired();
}
