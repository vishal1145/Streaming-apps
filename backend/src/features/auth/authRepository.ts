import type { Database } from "@/core/database";
import type { AuthRepository } from "./interfaces/AuthRepository";

const _USER_FIELDS = {
  id: true,
  email: true,
  displayName: true,
  avatarUrl: true,
  role: true,
  isBlocked: true,
} as const;
const _GOOGLE = "google";
const _OPEN_CODE_FIELDS = { id: true, codeHash: true, attemptsLeft: true, createdAt: true } as const;

export function createAuthRepository(database: Database): AuthRepository {
  return {
    async replaceSignInCode(code) {
      await database.$transaction([
        database.signInCode.deleteMany({ where: { email: code.email } }),
        database.signInCode.create({ data: code }),
      ]);
    },

    findOpenSignInCode(email, now) {
      return database.signInCode.findFirst({
        where: { email, usedAt: null, expiresAt: { gt: now } },
        orderBy: { createdAt: "desc" },
        select: _OPEN_CODE_FIELDS,
      });
    },

    async spendCodeAttempt(codeId) {
      await database.signInCode.updateMany({
        where: { id: codeId, attemptsLeft: { gt: 0 } },
        data: { attemptsLeft: { decrement: 1 } },
      });
    },

    async markCodeUsed(codeId, now) {
      const { count } = await database.signInCode.updateMany({
        where: { id: codeId, usedAt: null },
        data: { usedAt: now },
      });
      return count === 1;
    },

    findOrCreateUser(user) {
      return database.user.upsert({
        where: { email: user.email },
        create: user,
        update: user.role === "SUPER_ADMIN" ? { role: user.role } : {},
        select: _USER_FIELDS,
      });
    },

    findOrCreateGoogleUser({ googleUserId, email, displayName, avatarUrl, role }) {
      const googleAccount = { provider: _GOOGLE, providerUserId: googleUserId };

      return database.$transaction(async function linkOrCreate(transaction) {
        const linked = await transaction.oauthAccount.findUnique({
          where: { provider_providerUserId: googleAccount },
          select: { user: { select: _USER_FIELDS } },
        });
        if (linked !== null) return linked.user;

        return transaction.user.upsert({
          where: { email },
          create: { email, displayName, avatarUrl, role, oauthAccounts: { create: googleAccount } },
          update: { oauthAccounts: { create: googleAccount }, ...(role === "SUPER_ADMIN" ? { role } : {}) },
          select: _USER_FIELDS,
        });
      });
    },

    async createSession(session) {
      await database.session.create({ data: session });
    },

    async findSessionUser(tokenHash, now) {
      const session = await database.session.findFirst({
        where: { tokenHash, expiresAt: { gt: now } },
        select: { user: { select: _USER_FIELDS } },
      });
      return session?.user ?? null;
    },

    async deleteSession(tokenHash) {
      await database.session.deleteMany({ where: { tokenHash } });
    },

    async deleteExpired(now) {
      await database.$transaction([
        database.session.deleteMany({ where: { expiresAt: { lte: now } } }),
        database.signInCode.deleteMany({ where: { expiresAt: { lte: now } } }),
      ]);
    },
  };
}
