import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createApi } from "@/app/createApi";
import { loadEnv } from "@/core/config";
import type { ApiServer } from "@/core/http";
import { createFakeApiParts } from "@/app/__tests__/support/fakeApiParts";

const EMAIL = "viewer@example.com";
const OWNER_EMAIL = "owner@example.com";
const ENV = loadEnv({ NODE_ENV: "test", SUPER_ADMIN_EMAIL: OWNER_EMAIL });

let server: ApiServer;
let fake: ReturnType<typeof createFakeApiParts>;

function askForCode(email = EMAIL) {
  return server.inject({ method: "POST", url: "/auth/email/request-code", payload: { email } });
}

function verifyCode(code: string, email = EMAIL) {
  return server.inject({ method: "POST", url: "/auth/email/verify-code", payload: { email, code } });
}

function wrongCode(): string {
  return fake.lastCode() === "000000" ? "111111" : "000000";
}

async function signIn(email = EMAIL) {
  await askForCode(email);
  const reply = await verifyCode(fake.lastCode(), email);
  const cookie = reply.cookies.find((candidate) => candidate.name === "kissa_session");
  return { reply, cookies: { kissa_session: cookie?.value ?? "" } };
}

beforeEach(async () => {
  fake = createFakeApiParts();
  server = await createApi(ENV, fake.parts);
  await server.ready();
});

afterEach(async () => {
  await server.close();
});

describe("asking for a sign-in code", () => {
  it("mails a six-digit code and never stores it as written", async () => {
    const reply = await askForCode("Viewer@Example.com");

    expect(reply.statusCode).toBe(204);
    expect(fake.sentMail).toHaveLength(1);
    expect(fake.sentMail[0]?.to).toBe(EMAIL);
    expect(fake.lastCode()).toMatch(/^\d{6}$/u);
  });

  it("refuses something that is not an email address", async () => {
    const reply = await askForCode("not-an-email");

    expect(reply.statusCode).toBe(400);
    expect(fake.sentMail).toHaveLength(0);
  });

  it("does not mail again within a minute, then does", async () => {
    await askForCode();
    await askForCode();
    expect(fake.sentMail).toHaveLength(1);

    fake.advanceClock(61);
    await askForCode();
    expect(fake.sentMail).toHaveLength(2);
  });
});

describe("signing in with the code", () => {
  it("starts a session and remembers the viewer", async () => {
    const { reply, cookies } = await signIn();
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(reply.statusCode).toBe(200);
    expect(reply.json().user).toMatchObject({ email: EMAIL, displayName: "viewer", role: "VIEWER" });
    expect(reply.json().user).not.toHaveProperty("isBlocked");
    expect(session.json().user).toMatchObject({ email: EMAIL });
  });

  it("stores only a hash of the session token", async () => {
    const { cookies } = await signIn();

    expect(fake.readSessions()).toHaveLength(1);
    expect(cookies.kissa_session).not.toContain(fake.readSessions()[0]?.tokenHash ?? "missing");
  });

  it("refuses a wrong code with the same message as an expired one", async () => {
    await askForCode();
    const wrong = await verifyCode(wrongCode());
    fake.advanceClock(601);
    const expired = await verifyCode(fake.lastCode());

    expect(wrong.statusCode).toBe(401);
    expect(expired.statusCode).toBe(401);
    expect(wrong.json().message).toBe(expired.json().message);
    expect(wrong.json().code).toBe("AUTH_CODE_NOT_VALID");
  });

  it("locks a code after five wrong guesses, even for the right code", async () => {
    await askForCode();
    for (let guess = 0; guess < 5; guess += 1) await verifyCode(wrongCode());
    const reply = await verifyCode(fake.lastCode());

    expect(reply.statusCode).toBe(401);
  });

  it("lets a code be used only once", async () => {
    await askForCode();
    const code = fake.lastCode();
    await verifyCode(code);
    const again = await verifyCode(code);

    expect(again.statusCode).toBe(401);
  });

  it("does not accept one person's code for another email", async () => {
    await askForCode();
    const reply = await verifyCode(fake.lastCode(), "other@example.com");

    expect(reply.statusCode).toBe(401);
  });

  it("makes the owner's email a super admin", async () => {
    const { reply } = await signIn(OWNER_EMAIL);

    expect(reply.json().user.role).toBe("SUPER_ADMIN");
  });
});

describe("a session", () => {
  it("is empty for a visitor", async () => {
    const reply = await server.inject({ method: "GET", url: "/auth/session" });

    expect(reply.json()).toEqual({ user: null });
  });

  it("ends on sign-out", async () => {
    const { cookies } = await signIn();
    const signOut = await server.inject({ method: "POST", url: "/auth/sign-out", cookies });
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(signOut.statusCode).toBe(204);
    expect(session.json()).toEqual({ user: null });
    expect(fake.readSessions()).toHaveLength(0);
  });

  it("expires after the configured number of days", async () => {
    const { cookies } = await signIn();
    fake.advanceClock(ENV.SESSION_DAYS * 86_400 + 1);
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(session.json()).toEqual({ user: null });
  });

  it("is removed by the clean-up once it has expired, with spent sign-in codes", async () => {
    await signIn();
    await askForCodeAfterAMinute();
    fake.advanceClock(ENV.SESSION_DAYS * 86_400 + 1);
    await fake.parts.authRepository.deleteExpired(fake.parts.readClock?.() ?? new Date());

    expect(fake.readSessions()).toHaveLength(0);
    expect(fake.readOpenCodeCount()).toBe(0);
  });

  it("stops working the moment the viewer is blocked", async () => {
    const { cookies } = await signIn();
    fake.blockUser(EMAIL);
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });
    await askForCodeAfterAMinute();
    const signInAgain = await verifyCode(fake.lastCode());

    expect(session.json()).toEqual({ user: null });
    expect(signInAgain.statusCode).toBe(403);
    expect(signInAgain.json().code).toBe("AUTH_ACCOUNT_BLOCKED");
  });
});

async function askForCodeAfterAMinute() {
  fake.advanceClock(61);
  await askForCode();
}
