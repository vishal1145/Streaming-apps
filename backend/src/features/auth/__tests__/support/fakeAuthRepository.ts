import type * as authRepository from "../../authRepository";
import type { AuthUser, NewSession, NewSignInCode, OpenSignInCode } from "../../types/auth";

type StoredCode = NewSignInCode & OpenSignInCode & { usedAt: Date | null };

const users = new Map<string, AuthUser>();
const googleLinks = new Map<string, string>();
let codes: StoredCode[] = [];
let sessions: NewSession[] = [];

export const replaceSignInCode: typeof authRepository.replaceSignInCode = async (code) => {
  codes = codes.filter((stored) => stored.email !== code.email);
  codes.push({ ...code, id: `code-${codes.length + 1}-${code.email}`, createdAt: new Date(), usedAt: null });
};

export const deleteSignInCodes: typeof authRepository.deleteSignInCodes = async (email) => {
  codes = codes.filter((stored) => stored.email !== email);
};

export const findOpenSignInCode: typeof authRepository.findOpenSignInCode = async (email) =>
  codes.find((code) => code.email === email && code.usedAt === null && code.expiresAt > new Date()) ?? null;

export const spendCodeAttempt: typeof authRepository.spendCodeAttempt = async (codeId) => {
  codes = codes.map((code) => (code.id === codeId ? { ...code, attemptsLeft: code.attemptsLeft - 1 } : code));
};

export const markCodeUsed: typeof authRepository.markCodeUsed = async (codeId) => {
  const code = codes.find((stored) => stored.id === codeId && stored.usedAt === null);
  if (!code) return false;
  code.usedAt = new Date();
  return true;
};

export const findOrCreateUser: typeof authRepository.findOrCreateUser = async (user) => {
  const known = users.get(user.email);
  const saved: AuthUser = known
    ? { ...known, role: user.role === "SUPER_ADMIN" ? user.role : known.role }
    : { ...user, id: `user-${users.size + 1}`, avatarUrl: null, isBlocked: false };
  users.set(user.email, saved);
  return saved;
};

export const findOrCreateGoogleUser: typeof authRepository.findOrCreateGoogleUser = async (newUser) => {
  const { googleUserId, ...user } = newUser;
  const known = users.get(googleLinks.get(googleUserId) ?? user.email);
  const saved: AuthUser = known
    ? { ...known, role: user.role === "SUPER_ADMIN" ? user.role : known.role }
    : { ...user, id: `user-${users.size + 1}`, isBlocked: false };
  users.set(saved.email, saved);
  googleLinks.set(googleUserId, saved.email);
  return saved;
};

export const createSession: typeof authRepository.createSession = async (session) => {
  sessions.push(session);
};

export const findSessionUser: typeof authRepository.findSessionUser = async (tokenHash) => {
  const session = sessions.find((stored) => stored.tokenHash === tokenHash && stored.expiresAt > new Date());
  return [...users.values()].find((user) => user.id === session?.userId) ?? null;
};

export const noteSeen: typeof authRepository.noteSeen = async () => undefined;

export const deleteSession: typeof authRepository.deleteSession = async (tokenHash) => {
  sessions = sessions.filter((stored) => stored.tokenHash !== tokenHash);
};

export const deleteExpired: typeof authRepository.deleteExpired = async () => {
  sessions = sessions.filter((stored) => stored.expiresAt > new Date());
  codes = codes.filter((stored) => stored.expiresAt > new Date());
};

export function forgetEverything(): void {
  users.clear();
  googleLinks.clear();
  codes = [];
  sessions = [];
}

export function blockUser(email: string): void {
  const user = users.get(email);
  if (user) users.set(email, { ...user, isBlocked: true });
}

export function readSessions(): readonly NewSession[] {
  return sessions;
}

export function readOpenCodeCount(): number {
  return codes.length;
}

export function readGoogleLinkCount(): number {
  return googleLinks.size;
}
