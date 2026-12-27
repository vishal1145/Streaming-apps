import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createApi } from "@/app/createApi";
import { createFakeApiParts } from "@/app/__tests__/support/fakeApiParts";
import { loadEnv } from "@/core/config";
import type { ApiServer } from "@/core/http";
import { codeChallengeOf } from "@/shared/lib";

const ENV = loadEnv({ NODE_ENV: "test" });

let server: ApiServer;
let fake: ReturnType<typeof createFakeApiParts>;

async function startAtGoogle(destination?: string) {
  const reply = await server.inject({
    method: "GET",
    url: "/auth/google/start",
    query: destination ? { destination } : {},
  });
  const ticket = reply.cookies.find((cookie) => cookie.name === "kissa_google");
  const state = new URL(reply.headers.location as string).searchParams.get("state") ?? "";
  return { reply, state, cookies: { kissa_google: ticket?.value ?? "" } };
}

function returnFromGoogle(state: string, cookies: Record<string, string>, code = "google-code") {
  return server.inject({ method: "GET", url: "/auth/google/callback", query: { code, state }, cookies });
}

beforeEach(async () => {
  fake = createFakeApiParts();
  server = await createApi(ENV, fake.parts);
  await server.ready();
});

afterEach(async () => {
  await server.close();
});

describe("sign-in options", () => {
  it("offers Google only when it is set up", async () => {
    const withGoogle = await server.inject({ method: "GET", url: "/auth/options" });
    const bareServer = await createApi(ENV, { ...fake.parts, googleIdentity: null });
    const withoutGoogle = await bareServer.inject({ method: "GET", url: "/auth/options" });
    const start = await bareServer.inject({ method: "GET", url: "/auth/google/start" });
    await bareServer.close();

    expect(withGoogle.json()).toEqual({ googleSignIn: true });
    expect(withoutGoogle.json()).toEqual({ googleSignIn: false });
    expect(start.statusCode).toBe(503);
    expect(start.json().code).toBe("AUTH_GOOGLE_NOT_SET_UP");
  });
});

describe("signing in with Google", () => {
  it("sends the visitor to Google with a one-time ticket", async () => {
    const { reply, state, cookies } = await startAtGoogle();

    expect(reply.statusCode).toBe(302);
    expect(reply.headers.location).toContain("https://accounts.google.com/");
    expect(state.length).toBeGreaterThan(20);
    expect(cookies.kissa_google).not.toBe("");
    expect(String(reply.headers["set-cookie"])).toContain("HttpOnly");
  });

  it("signs the visitor in when Google sends them back, and proves it asked", async () => {
    const { state, cookies } = await startAtGoogle();
    const reply = await returnFromGoogle(state, cookies);
    const sessionCookie = reply.cookies.find((cookie) => cookie.name === "kissa_session");
    const session = await server.inject({
      method: "GET",
      url: "/auth/session",
      cookies: { kissa_session: sessionCookie?.value ?? "" },
    });

    expect(reply.statusCode).toBe(302);
    expect(reply.headers.location).toBe(ENV.WEB_ORIGIN);
    expect(session.json().user).toMatchObject({ email: "google.viewer@example.com", displayName: "Google Viewer" });
    expect(codeChallengeOf(fake.google.lastCodeVerifier)).toBe(fake.google.lastCodeChallenge);
  });

  it("returns an admin to the admin site", async () => {
    const { state, cookies } = await startAtGoogle("admin");
    const reply = await returnFromGoogle(state, cookies);

    expect(reply.headers.location).toBe(ENV.ADMIN_ORIGIN);
  });

  it("refuses a return that this browser never started", async () => {
    const { state, cookies } = await startAtGoogle();
    const forgedState = await returnFromGoogle("forged-state", cookies);
    const noTicket = await returnFromGoogle(state, {});

    for (const reply of [forgedState, noTicket]) {
      expect(reply.headers.location).toBe(`${ENV.WEB_ORIGIN}/sign-in?problem=AUTH_GOOGLE_FAILED`);
      expect(reply.cookies.some((cookie) => cookie.name === "kissa_session")).toBe(false);
    }
    expect(fake.readSessions()).toHaveLength(0);
  });

  it("lets a ticket be used only once", async () => {
    const { state, cookies } = await startAtGoogle();
    const first = await returnFromGoogle(state, cookies);

    expect(String(first.headers["set-cookie"])).toContain("kissa_google=;");
  });

  it("refuses an email address Google has not verified", async () => {
    fake.google.profile = { ...fake.google.profile, isEmailVerified: false };
    const { state, cookies } = await startAtGoogle();
    const reply = await returnFromGoogle(state, cookies);

    expect(reply.headers.location).toContain("problem=AUTH_GOOGLE_EMAIL_NOT_VERIFIED");
    expect(fake.readSessions()).toHaveLength(0);
  });

  it("recognises the same Google account the second time", async () => {
    const first = await startAtGoogle();
    await returnFromGoogle(first.state, first.cookies);
    const second = await startAtGoogle();
    await returnFromGoogle(second.state, second.cookies);

    expect(fake.googleLinkCount()).toBe(1);
    expect(fake.readSessions()).toHaveLength(2);
    expect(new Set(fake.readSessions().map((session) => session.userId)).size).toBe(1);
  });
});
