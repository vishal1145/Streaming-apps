import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import { env } from "@/core/config";
import type { ApiServer } from "@/core/http";
import { codeChallengeOf } from "@/shared/lib";
import { forgetEverything, readGoogleLinkCount, readSessions } from "./support/fakeAuthRepository";
import { answerAsGoogle } from "./support/fakeGoogle";

vi.mock("@/features/settings/settingsRepository", () => ({ findSavedSettings: async () => ({}) }));
vi.mock("../authRepository", () => import("./support/fakeAuthRepository"));

let server: ApiServer;
let google: ReturnType<typeof answerAsGoogle>;

async function startAtGoogle(destination?: string, next?: string) {
  const reply = await server.inject({
    method: "GET",
    url: "/auth/google/start",
    query: { ...(destination && { destination }), ...(next && { next }) },
  });
  const ticket = reply.cookies.find((cookie) => cookie.name === "kissa_google");
  const consent = new URL(reply.headers.location as string).searchParams;
  const state = consent.get("state") ?? "";
  return { reply, state, codeChallenge: consent.get("code_challenge"), cookies: { kissa_google: ticket?.value ?? "" } };
}

function returnFromGoogle(state: string, cookies: Record<string, string>, code = "google-code") {
  return server.inject({ method: "GET", url: "/auth/google/callback", query: { code, state }, cookies });
}

beforeEach(async () => {
  env.GOOGLE_CLIENT_ID = "test-client";
  env.GOOGLE_CLIENT_SECRET = "test-secret";
  forgetEverything();
  google = answerAsGoogle();
  server = await buildServer();
  await server.ready();
});

afterEach(async () => {
  await server.close();
  vi.unstubAllGlobals();
});

describe("sign-in options", () => {
  it("offers Google only when it is set up", async () => {
    const withGoogle = await server.inject({ method: "GET", url: "/auth/options" });
    env.GOOGLE_CLIENT_ID = undefined;
    env.GOOGLE_CLIENT_SECRET = undefined;
    const withoutGoogle = await server.inject({ method: "GET", url: "/auth/options" });
    const start = await server.inject({ method: "GET", url: "/auth/google/start" });

    expect(withGoogle.json().data).toEqual({ googleSignIn: true, emailSignIn: true });
    expect(withoutGoogle.json().data).toEqual({ googleSignIn: false, emailSignIn: true });
    expect(start.statusCode).toBe(503);
    expect(start.json().error.code).toBe("AUTH_GOOGLE_NOT_SET_UP");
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
    const { state, cookies, codeChallenge } = await startAtGoogle();
    const reply = await returnFromGoogle(state, cookies);
    const sessionCookie = reply.cookies.find((cookie) => cookie.name === "kissa_session");
    const session = await server.inject({
      method: "GET",
      url: "/auth/session",
      cookies: { kissa_session: sessionCookie?.value ?? "" },
    });

    expect(reply.statusCode).toBe(302);
    expect(reply.headers.location).toBe(env.WEB_ORIGIN);
    expect(session.json().data).toMatchObject({ email: "google.viewer@example.com", displayName: "Google Viewer" });
    expect(codeChallengeOf(google.lastCodeVerifier)).toBe(codeChallenge);
  });

  it("returns an admin to the admin site", async () => {
    const { state, cookies } = await startAtGoogle("admin");
    const reply = await returnFromGoogle(state, cookies);

    expect(reply.headers.location).toBe(env.ADMIN_ORIGIN);
  });

  it("takes the visitor back to the page they came from", async () => {
    const { state, cookies } = await startAtGoogle("web", "/watch/the-last-lighthouse");
    const reply = await returnFromGoogle(state, cookies);

    expect(reply.headers.location).toBe(`${env.WEB_ORIGIN}/watch/the-last-lighthouse`);
  });

  it("remembers that page when sign-in fails", async () => {
    const { cookies } = await startAtGoogle("web", "/my-list");
    const reply = await returnFromGoogle("forged-state", cookies);

    expect(reply.headers.location).toBe(`${env.WEB_ORIGIN}/sign-in?problem=AUTH_GOOGLE_FAILED&next=%2Fmy-list`);
  });

  it.each(["https://evil.example", "//evil.example", "/\\evil.example", "/\t/evil.example"])(
    "refuses to send the visitor to another site: %j",
    async (next) => {
      const reply = await server.inject({ method: "GET", url: "/auth/google/start", query: { next } });

      expect(reply.statusCode).toBe(400);
    },
  );

  it("refuses a return that this browser never started", async () => {
    const { state, cookies } = await startAtGoogle();
    const forgedState = await returnFromGoogle("forged-state", cookies);
    const noTicket = await returnFromGoogle(state, {});

    for (const reply of [forgedState, noTicket]) {
      expect(reply.headers.location).toBe(`${env.WEB_ORIGIN}/sign-in?problem=AUTH_GOOGLE_FAILED`);
      expect(reply.cookies.some((cookie) => cookie.name === "kissa_session")).toBe(false);
    }
    expect(readSessions()).toHaveLength(0);
  });

  it("lets a ticket be used only once", async () => {
    const { state, cookies } = await startAtGoogle();
    const first = await returnFromGoogle(state, cookies);

    expect(String(first.headers["set-cookie"])).toContain("kissa_google=;");
  });

  it("refuses an email address Google has not verified", async () => {
    google.profile.email_verified = false;
    const { state, cookies } = await startAtGoogle();
    const reply = await returnFromGoogle(state, cookies);

    expect(reply.headers.location).toContain("problem=AUTH_GOOGLE_EMAIL_NOT_VERIFIED");
    expect(readSessions()).toHaveLength(0);
  });

  it("recognises the same Google account the second time", async () => {
    const first = await startAtGoogle();
    await returnFromGoogle(first.state, first.cookies);
    const second = await startAtGoogle();
    await returnFromGoogle(second.state, second.cookies);

    expect(readGoogleLinkCount()).toBe(1);
    expect(readSessions()).toHaveLength(2);
    expect(new Set(readSessions().map((session) => session.userId)).size).toBe(1);
  });
});
