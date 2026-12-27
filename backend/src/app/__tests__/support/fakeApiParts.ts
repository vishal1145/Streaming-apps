import type { ApiParts } from "@/app/types/api";
import type { AuthRepository, AuthUser, GoogleIdentity, GoogleProfile } from "@/features/auth";
import type { MailMessage } from "@/core/mail";

type StoredCode = {
  id: string;
  email: string;
  codeHash: string;
  attemptsLeft: number;
  expiresAt: Date;
  createdAt: Date;
  usedAt: Date | null;
};
type StoredSession = { userId: string; tokenHash: string; expiresAt: Date };

const GOOGLE_PROFILE: GoogleProfile = {
  googleUserId: "google-user-1",
  email: "google.viewer@example.com",
  isEmailVerified: true,
  displayName: "Google Viewer",
  avatarUrl: "https://lh3.googleusercontent.com/a/photo",
};

export function createFakeApiParts(startsAt: Date = new Date("2026-01-01T10:00:00Z")) {
  const google = { profile: GOOGLE_PROFILE, lastCodeVerifier: "", lastCodeChallenge: "" };
  const googleLinks = new Map<string, string>();
  const clock = { now: startsAt };
  const sentMail: MailMessage[] = [];
  const users = new Map<string, AuthUser>();
  let codes: StoredCode[] = [];
  let sessions: StoredSession[] = [];

  const authRepository: AuthRepository = {
    async replaceSignInCode(code) {
      codes = codes.filter((stored) => stored.email !== code.email);
      codes.push({ ...code, id: `code-${codes.length + 1}-${code.email}`, createdAt: clock.now, usedAt: null });
    },
    async findOpenSignInCode(email, now) {
      return codes.find((code) => code.email === email && code.usedAt === null && code.expiresAt > now) ?? null;
    },
    async spendCodeAttempt(codeId) {
      const code = codes.find((stored) => stored.id === codeId);
      if (code && code.attemptsLeft > 0) code.attemptsLeft -= 1;
    },
    async markCodeUsed(codeId, now) {
      const code = codes.find((stored) => stored.id === codeId && stored.usedAt === null);
      if (!code) return false;
      code.usedAt = now;
      return true;
    },
    async findOrCreateUser(user) {
      const known = users.get(user.email);
      const saved: AuthUser = known
        ? { ...known, role: user.role === "SUPER_ADMIN" ? user.role : known.role }
        : { ...user, id: `user-${users.size + 1}`, avatarUrl: null, isBlocked: false };
      users.set(user.email, saved);
      return saved;
    },
    async findOrCreateGoogleUser({ googleUserId, ...user }) {
      const linkedEmail = googleLinks.get(googleUserId);
      const known = users.get(linkedEmail ?? user.email);
      const saved: AuthUser = known ?? { ...user, id: `user-${users.size + 1}`, isBlocked: false };
      users.set(saved.email, saved);
      googleLinks.set(googleUserId, saved.email);
      return saved;
    },
    async createSession(session) {
      sessions.push(session);
    },
    async findSessionUser(tokenHash, now) {
      const session = sessions.find((stored) => stored.tokenHash === tokenHash && stored.expiresAt > now);
      return [...users.values()].find((user) => user.id === session?.userId) ?? null;
    },
    async deleteSession(tokenHash) {
      sessions = sessions.filter((stored) => stored.tokenHash !== tokenHash);
    },
    async deleteExpired(now) {
      sessions = sessions.filter((stored) => stored.expiresAt > now);
      codes = codes.filter((stored) => stored.expiresAt > now);
    },
  };

  const googleIdentity: GoogleIdentity = {
    consentUrl(state, codeChallenge) {
      google.lastCodeChallenge = codeChallenge;
      return `https://accounts.google.com/o/oauth2/v2/auth?state=${state}&code_challenge=${codeChallenge}`;
    },
    async readProfile(_authorizationCode, codeVerifier) {
      google.lastCodeVerifier = codeVerifier;
      return google.profile;
    },
  };

  const parts: ApiParts = {
    authRepository,
    googleIdentity,
    mailer: {
      async send(message) {
        sentMail.push(message);
      },
    },
    readClock: () => clock.now,
    release: async () => undefined,
  };

  return {
    parts,
    sentMail,
    lastCode: () => /\d{6}/u.exec(sentMail.at(-1)?.text ?? "")?.[0] ?? "",
    advanceClock: (seconds: number) => {
      clock.now = new Date(clock.now.getTime() + seconds * 1000);
    },
    blockUser: (email: string) => {
      const user = users.get(email);
      if (user) users.set(email, { ...user, isBlocked: true });
    },
    readSessions: () => sessions,
    readOpenCodeCount: () => codes.length,
    google,
    googleLinkCount: () => googleLinks.size,
  };
}
