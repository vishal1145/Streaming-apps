import { afterAll, describe, expect, it } from "vitest";
import { createAuthRepository, createAuthService } from "@/features/auth";
import { loadEnv } from "@/core/config";
import { createDatabase } from "@/core/database";
import type { MailMessage } from "@/core/mail";

const TEST_DATABASE_URL = process.env["TEST_DATABASE_URL"];
const EMAIL = `database-test-${Date.now()}@example.com`;

describe.skipIf(TEST_DATABASE_URL === undefined)("sign-in against a real database", () => {
  const env = loadEnv({ NODE_ENV: "test", DATABASE_URL: TEST_DATABASE_URL });
  const database = createDatabase(env);
  const sentMail: MailMessage[] = [];
  const authService = createAuthService({
    env,
    repository: createAuthRepository(database),
    mailer: {
      async send(message) {
        sentMail.push(message);
      },
    },
    googleIdentity: {
      consentUrl: () => "https://accounts.google.com/",
      readProfile: async () => ({
        googleUserId: `google-${EMAIL}`,
        email: EMAIL,
        isEmailVerified: true,
        displayName: "Database Test",
        avatarUrl: null,
      }),
    },
  });

  afterAll(async () => {
    await database.user.deleteMany({ where: { email: EMAIL } });
    await database.signInCode.deleteMany({ where: { email: EMAIL } });
    await database.$disconnect();
  });

  it("signs in, reads the session, then signs out", async () => {
    await authService.requestSignInCode(EMAIL);
    const code = /\d{6}/u.exec(sentMail[0]?.text ?? "")?.[0] ?? "";

    await expect(authService.verifySignInCode(EMAIL, code === "000000" ? "111111" : "000000")).rejects.toThrow(
      "not valid",
    );
    const { user, sessionToken } = await authService.verifySignInCode(EMAIL, code);

    expect(user.email).toBe(EMAIL);
    expect(await authService.resolveSession(sessionToken)).toEqual({ userId: user.id, role: "VIEWER" });
    await expect(authService.verifySignInCode(EMAIL, code)).rejects.toThrow("not valid");

    await authService.signOut(sessionToken);
    expect(await authService.resolveSession(sessionToken)).toBeNull();
  });

  it("links a Google account to the viewer with the same email, once", async () => {
    const first = await authService.finishGoogleSignIn("code", "verifier");
    const second = await authService.finishGoogleSignIn("code", "verifier");
    const links = await database.oauthAccount.count({ where: { userId: first.user.id } });

    expect(first.user.email).toBe(EMAIL);
    expect(second.user.id).toBe(first.user.id);
    expect(links).toBe(1);
  });

  it("removes what has expired and keeps what has not", async () => {
    const { sessionToken } = await authService.finishGoogleSignIn("code", "verifier");
    await database.session.updateMany({ where: { user: { email: EMAIL } }, data: { expiresAt: new Date(0) } });
    const { sessionToken: freshToken } = await authService.finishGoogleSignIn("code", "verifier");

    await authService.removeExpired();

    expect(await authService.resolveSession(sessionToken)).toBeNull();
    expect(await authService.resolveSession(freshToken)).not.toBeNull();
  });
});
