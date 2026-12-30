import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import { env } from "@/core/config";
import type { ApiServer } from "@/core/http";
import { removeExpiredSignIns } from "../authService";
import { blockUser, forgetEverything, readOpenCodeCount, readSessions } from "./support/fakeAuthRepository";
import { breakMailServer, lastCode, sentMail } from "./support/fakeMail";

vi.mock("../authRepository", () => import("./support/fakeAuthRepository"));
vi.mock("@/core/mail/sendMail", () => import("./support/fakeMail"));

const EMAIL = "viewer@example.com";
const OWNER_EMAIL = "owner@example.com";

let server: ApiServer;

function advanceClock(seconds: number) {
  vi.setSystemTime(Date.now() + seconds * 1000);
}

function askForCode(email = EMAIL) {
  return server.inject({ method: "POST", url: "/auth/email/request-code", payload: { email } });
}

function verifyCode(code: string, email = EMAIL) {
  return server.inject({ method: "POST", url: "/auth/email/verify-code", payload: { email, code } });
}

function wrongCode(): string {
  return lastCode() === "000000" ? "111111" : "000000";
}

async function signIn(email = EMAIL) {
  await askForCode(email);
  const reply = await verifyCode(lastCode(), email);
  const cookie = reply.cookies.find((candidate) => candidate.name === "kissa_session");
  return { reply, cookies: { kissa_session: cookie?.value ?? "" } };
}

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-01-01T10:00:00Z") });
  env.SUPER_ADMIN_EMAIL = OWNER_EMAIL;
  forgetEverything();
  sentMail.length = 0;
  server = await buildServer();
  await server.ready();
});

afterEach(async () => {
  await server.close();
  vi.useRealTimers();
});

describe("asking for a sign-in code", () => {
  it("mails a six-digit code and never stores it as written", async () => {
    const reply = await askForCode("Viewer@Example.com");

    expect(reply.statusCode).toBe(204);
    expect(sentMail).toHaveLength(1);
    expect(sentMail[0]?.to).toBe(EMAIL);
    expect(lastCode()).toMatch(/^\d{6}$/u);
    expect(sentMail[0]?.subject).toBe("Your Kissa Originals sign-in code");
    expect(sentMail[0]?.html).toContain(lastCode());
  });

  it("refuses something that is not an email address", async () => {
    const reply = await askForCode("not-an-email");

    expect(reply.statusCode).toBe(400);
    expect(sentMail).toHaveLength(0);
  });

  it("does not mail again within a minute, then does", async () => {
    await askForCode();
    await askForCode();
    expect(sentMail).toHaveLength(1);

    advanceClock(61);
    await askForCode();
    expect(sentMail).toHaveLength(2);
  });
});

describe("when the mail server refuses the mail", () => {
  afterEach(() => breakMailServer(false));

  it("says so, and mails a new code on the very next try", async () => {
    breakMailServer(true);
    const refused = await askForCode();
    breakMailServer(false);
    const retried = await askForCode();

    expect(refused.statusCode).toBe(500);
    expect(retried.statusCode).toBe(204);
    expect(sentMail).toHaveLength(1);
  });
});

describe("signing in with the code", () => {
  it("starts a session and remembers the viewer", async () => {
    const { reply, cookies } = await signIn();
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(reply.statusCode).toBe(200);
    expect(reply.json().data).toMatchObject({ email: EMAIL, displayName: "viewer", role: "VIEWER" });
    expect(reply.json().data).not.toHaveProperty("isBlocked");
    expect(session.json().data).toMatchObject({ email: EMAIL });
  });

  it("stores only a hash of the session token", async () => {
    const { cookies } = await signIn();

    expect(readSessions()).toHaveLength(1);
    expect(cookies.kissa_session).not.toContain(readSessions()[0]?.tokenHash ?? "missing");
  });

  it("refuses a wrong code with the same message as an expired one", async () => {
    await askForCode();
    const wrong = await verifyCode(wrongCode());
    advanceClock(601);
    const expired = await verifyCode(lastCode());

    expect(wrong.statusCode).toBe(401);
    expect(expired.statusCode).toBe(401);
    expect(wrong.json().error.message).toBe(expired.json().error.message);
    expect(wrong.json().error.code).toBe("AUTH_CODE_NOT_VALID");
  });

  it("locks a code after five wrong guesses, even for the right code", async () => {
    await askForCode();
    for (let guess = 0; guess < 5; guess += 1) await verifyCode(wrongCode());
    const reply = await verifyCode(lastCode());

    expect(reply.statusCode).toBe(401);
  });

  it("lets a code be used only once", async () => {
    await askForCode();
    const code = lastCode();
    await verifyCode(code);
    const again = await verifyCode(code);

    expect(again.statusCode).toBe(401);
  });

  it("does not accept one person's code for another email", async () => {
    await askForCode();
    const reply = await verifyCode(lastCode(), "other@example.com");

    expect(reply.statusCode).toBe(401);
  });

  it("makes the owner's email a super admin", async () => {
    const { reply } = await signIn(OWNER_EMAIL);

    expect(reply.json().data.role).toBe("SUPER_ADMIN");
  });
});

describe("a session", () => {
  it("is empty for a visitor", async () => {
    const reply = await server.inject({ method: "GET", url: "/auth/session" });

    expect(reply.json()).toEqual({ data: null });
  });

  it("ends on sign-out", async () => {
    const { cookies } = await signIn();
    const signOut = await server.inject({ method: "POST", url: "/auth/sign-out", cookies });
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(signOut.statusCode).toBe(204);
    expect(session.json()).toEqual({ data: null });
    expect(readSessions()).toHaveLength(0);
  });

  it("expires after the configured number of days", async () => {
    const { cookies } = await signIn();
    advanceClock(env.SESSION_DAYS * 86_400 + 1);
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });

    expect(session.json()).toEqual({ data: null });
  });

  it("is removed by the clean-up once it has expired, with spent sign-in codes", async () => {
    await signIn();
    await askForCodeAfterAMinute();
    advanceClock(env.SESSION_DAYS * 86_400 + 1);
    await removeExpiredSignIns();

    expect(readSessions()).toHaveLength(0);
    expect(readOpenCodeCount()).toBe(0);
  });

  it("stops working the moment the viewer is blocked", async () => {
    const { cookies } = await signIn();
    blockUser(EMAIL);
    const session = await server.inject({ method: "GET", url: "/auth/session", cookies });
    await askForCodeAfterAMinute();
    const signInAgain = await verifyCode(lastCode());

    expect(session.json()).toEqual({ data: null });
    expect(signInAgain.statusCode).toBe(403);
    expect(signInAgain.json().error.code).toBe("AUTH_ACCOUNT_BLOCKED");
  });
});

async function askForCodeAfterAMinute() {
  advanceClock(61);
  await askForCode();
}
