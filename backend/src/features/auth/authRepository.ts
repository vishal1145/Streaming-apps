import { database } from "@/core/database";
import type { AuthUser, NewGoogleUser, NewSession, NewSignInCode, NewUser, OpenSignInCode } from "./types/auth";

const _GOOGLE = "google";
const _OPEN_CODE_FIELDS = { id: true, codeHash: true, attemptsLeft: true, createdAt: true } as const;
const _USER_FIELDS = {
  id: true,
  email: true,
  displayName: true,
  avatarUrl: true,
  role: true,
  isBlocked: true,
} as const;

export async function replaceSignInCode(code: NewSignInCode): Promise<void> {
  await database.$transaction([
    database.signInCode.deleteMany({ where: { email: code.email } }),
    database.signInCode.create({ data: code }),
  ]);
}

export async function deleteSignInCodes(email: string): Promise<void> {
  await database.signInCode.deleteMany({ where: { email } });
}

export async function findOpenSignInCode(email: string): Promise<OpenSignInCode | null> {
  return database.signInCode.findFirst({
    where: { email, usedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: "desc" },
    select: _OPEN_CODE_FIELDS,
  });
}

export async function spendCodeAttempt(codeId: string): Promise<void> {
  await database.signInCode.updateMany({
    where: { id: codeId, attemptsLeft: { gt: 0 } },
    data: { attemptsLeft: { decrement: 1 } },
  });
}

export async function markCodeUsed(codeId: string): Promise<boolean> {
  const { count } = await database.signInCode.updateMany({
    where: { id: codeId, usedAt: null },
    data: { usedAt: new Date() },
  });
  return count === 1;
}

export async function findOrCreateUser(user: NewUser): Promise<AuthUser> {
  return database.user.upsert({
    where: { email: user.email },
    create: user,
    update: user.role === "SUPER_ADMIN" ? { role: user.role } : {},
    select: _USER_FIELDS,
  });
}

export async function findOrCreateGoogleUser(user: NewGoogleUser): Promise<AuthUser> {
  const { googleUserId, email, displayName, avatarUrl, role } = user;
  const googleAccount = { provider: _GOOGLE, providerUserId: googleUserId };

  return database.$transaction(async function linkOrCreate(transaction) {
    const linked = await transaction.oauthAccount.findUnique({
      where: { provider_providerUserId: googleAccount },
      select: { user: { select: _USER_FIELDS } },
    });
    if (linked !== null) {
      const becomesOwner = role === "SUPER_ADMIN" && linked.user.role !== role;
      if (!becomesOwner) return linked.user;
      return transaction.user.update({ where: { id: linked.user.id }, data: { role }, select: _USER_FIELDS });
    }

    return transaction.user.upsert({
      where: { email },
      create: { email, displayName, avatarUrl, role, oauthAccounts: { create: googleAccount } },
      update: { oauthAccounts: { create: googleAccount }, ...(role === "SUPER_ADMIN" ? { role } : {}) },
      select: _USER_FIELDS,
    });
  });
}

export async function createSession(session: NewSession): Promise<void> {
  await database.session.create({ data: session });
}

export async function findSessionUser(tokenHash: string): Promise<AuthUser | null> {
  const session = await database.session.findFirst({
    where: { tokenHash, expiresAt: { gt: new Date() } },
    select: { user: { select: _USER_FIELDS } },
  });
  return session?.user ?? null;
}

export async function noteSeen(userId: string): Promise<void> {
  await database.user.updateMany({ where: { id: userId }, data: { lastSeenAt: new Date() } });
}

export async function deleteSession(tokenHash: string): Promise<void> {
  await database.session.deleteMany({ where: { tokenHash } });
}

export async function deleteExpired(): Promise<void> {
  const hasPassed = { lte: new Date() };
  await database.$transaction([
    database.session.deleteMany({ where: { expiresAt: hasPassed } }),
    database.signInCode.deleteMany({ where: { expiresAt: hasPassed } }),
  ]);
}
