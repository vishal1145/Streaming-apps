import { afterEach, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import { env } from "@/core/config";
import {
  requireRole,
  requireSignedIn,
  SESSION_COOKIE,
  setSessionCookie,
  type ApiServer,
  type SessionIdentity,
} from "@/core/http";
import { alreadyExists } from "@/core/error-handling";

const SESSIONS: Record<string, SessionIdentity> = {
  "viewer-token": { userId: "viewer-1", role: "VIEWER" },
  "admin-token": { userId: "admin-1", role: "ADMIN" },
};

vi.mock("@/features/auth/authService", () => ({
  findCaller: async (sessionToken: string) => SESSIONS[sessionToken] ?? null,
}));

let server: ApiServer;

async function startServer(): Promise<ApiServer> {
  server = await buildServer();
  server.get("/probe/signed-in", { preHandler: requireSignedIn }, async (request) => ({
    userId: request.session?.userId,
  }));
  server.get("/probe/admin", { preHandler: requireRole("ADMIN") }, async () => ({ allowed: true }));
  server.post("/probe/change", async () => ({ changed: true }));
  server.get("/probe/known-problem", async () => {
    throw alreadyExists("That name");
  });
  server.get("/probe/crash", async () => {
    throw new Error("database password is hunter2");
  });
  server.get("/probe/sign-in", async (_request, reply) => {
    setSessionCookie(reply, "viewer-token");
    return { signedIn: true };
  });
  await server.ready();
  return server;
}

function sessionCookie(sessionToken: string): Record<string, string> {
  return { [SESSION_COOKIE]: server.signCookie(sessionToken) };
}

afterEach(async () => {
  await server.close();
});

describe("who may call what", () => {
  it("asks a caller without a session to sign in", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/probe/signed-in" });

    expect(reply.statusCode).toBe(401);
    expect(reply.json().error).toMatchObject({ code: "SIGN_IN_REQUIRED", kind: "authentication" });
  });

  it("knows the caller from a signed session cookie", async () => {
    await startServer();
    const reply = await server.inject({
      method: "GET",
      url: "/probe/signed-in",
      cookies: sessionCookie("viewer-token"),
    });

    expect(reply.json()).toEqual({ userId: "viewer-1" });
  });

  it("ignores a session cookie that was not signed by this server", async () => {
    await startServer();
    const reply = await server.inject({
      method: "GET",
      url: "/probe/signed-in",
      cookies: { [SESSION_COOKIE]: "admin-token" },
    });

    expect(reply.statusCode).toBe(401);
  });

  it("keeps a viewer out of an admin route and lets an admin in", async () => {
    await startServer();
    const asViewer = await server.inject({
      method: "GET",
      url: "/probe/admin",
      cookies: sessionCookie("viewer-token"),
    });
    const asAdmin = await server.inject({ method: "GET", url: "/probe/admin", cookies: sessionCookie("admin-token") });

    expect(asViewer.statusCode).toBe(403);
    expect(asViewer.json().error).toMatchObject({ kind: "authorization" });
    expect(asAdmin.statusCode).toBe(200);
  });

  it("refuses a change sent from a site that is not ours", async () => {
    await startServer();
    const fromStranger = await server.inject({
      method: "POST",
      url: "/probe/change",
      headers: { origin: "https://evil.example" },
    });
    const fromOurSite = await server.inject({
      method: "POST",
      url: "/probe/change",
      headers: { origin: env.WEB_ORIGIN },
    });

    expect(fromStranger.statusCode).toBe(403);
    expect(fromOurSite.statusCode).toBe(200);
  });
});

describe("what a failed request says", () => {
  it("replies to an unknown address with a request id", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/nowhere" });

    expect(reply.statusCode).toBe(404);
    expect(reply.json().error).toMatchObject({ kind: "notFound", requestId: expect.any(String) });
  });

  it("passes on a problem the app raised on purpose", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/probe/known-problem" });

    expect(reply.statusCode).toBe(409);
    expect(reply.json().error).toMatchObject({
      code: "ALREADY_EXISTS",
      kind: "conflict",
      message: "That name already exists.",
    });
  });

  it("never shows the details of an unexpected crash", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/probe/crash" });

    expect(reply.statusCode).toBe(500);
    expect(reply.body).not.toContain("hunter2");
    expect(reply.json().error).toMatchObject({ code: "INTERNAL_ERROR", kind: "internal" });
  });
});

describe("headers and cookies", () => {
  it("sends the protective headers", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/health" });

    expect(reply.headers["x-content-type-options"]).toBe("nosniff");
    expect(reply.headers["x-frame-options"]).toBeDefined();
  });

  it("sets a session cookie that scripts cannot read", async () => {
    const reply = await (await startServer()).inject({ method: "GET", url: "/probe/sign-in" });
    const setCookie = String(reply.headers["set-cookie"]);

    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Lax");
    expect(setCookie).not.toContain("kissa_session=viewer-token;");
  });

  it("allows only our own sites to read replies", async () => {
    await startServer();
    const stranger = await server.inject({
      method: "GET",
      url: "/health",
      headers: { origin: "https://evil.example" },
    });
    const ourSite = await server.inject({ method: "GET", url: "/health", headers: { origin: env.ADMIN_ORIGIN } });

    expect(stranger.headers["access-control-allow-origin"]).toBeUndefined();
    expect(ourSite.headers["access-control-allow-origin"]).toBe(env.ADMIN_ORIGIN);
  });
});
