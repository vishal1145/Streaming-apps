import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import type { ApiServer } from "@/core/http";
import type { Role } from "@/shared/types";

let caller: { userId: string; role: Role } | null = null;

vi.mock("@/features/auth/identifyCaller", () => ({
  identifyCaller: async (request: { session: unknown }) => {
    request.session = caller;
  },
}));

const SAMPLE_ID = "0197a0c0-0000-7000-8000-000000000001";
const METHODS = ["get", "post", "put", "patch", "delete"] as const;
const OPEN_ADDRESSES = ["/health", "/site", "/auth/", "/catalog/", "/playback/", "/media/", "/artwork/"];

let server: ApiServer;
let routes: { method: (typeof METHODS)[number]; url: string }[];

function statusOf(route: (typeof routes)[number]) {
  return server
    .inject({ method: route.method, url: route.url.replaceAll(/\{\w+\}/gu, SAMPLE_ID) })
    .then((reply) => reply.statusCode);
}

beforeAll(async () => {
  server = await buildServer();
  await server.ready();
  routes = Object.entries(server.swagger().paths ?? {}).flatMap(([url, operations]) =>
    METHODS.filter((method) => method in (operations ?? {})).map((method) => ({ method, url })),
  );
});

afterAll(() => server.close());

describe("who may call what", () => {
  it("knows every address, and each belongs to one group", () => {
    const ungrouped = routes.filter(
      ({ url }) =>
        !url.startsWith("/admin/") && !url.startsWith("/me/") && !OPEN_ADDRESSES.some((open) => url.startsWith(open)),
    );

    expect(routes.length).toBeGreaterThan(50);
    expect(ungrouped).toEqual([]);
  });

  it("refuses a visitor on every private address", async () => {
    caller = null;
    const privateRoutes = routes.filter(({ url }) => url.startsWith("/admin/") || url.startsWith("/me/"));

    for (const route of privateRoutes) expect([route, await statusOf(route)]).toEqual([route, 401]);
  });

  it("refuses an ordinary viewer on every admin address", async () => {
    caller = { userId: SAMPLE_ID, role: "VIEWER" };
    const adminRoutes = routes.filter(({ url }) => url.startsWith("/admin/"));

    for (const route of adminRoutes) expect([route, await statusOf(route)]).toEqual([route, 403]);
  });

  it("keeps admins, settings and deleting titles for super admins", async () => {
    caller = { userId: SAMPLE_ID, role: "ADMIN" };
    const ownerRoutes = routes.filter(
      ({ url, method }) =>
        url.startsWith("/admin/admins") ||
        url.startsWith("/admin/settings") ||
        (method === "delete" && url === "/admin/titles/{titleId}"),
    );

    expect(ownerRoutes).toHaveLength(7);
    for (const route of ownerRoutes) expect([route, await statusOf(route)]).toEqual([route, 403]);
  });
});
