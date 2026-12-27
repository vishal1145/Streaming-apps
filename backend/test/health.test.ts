import { describe, expect, it } from "vitest";
import { createApi } from "@/apps/createApi";
import { loadEnv } from "@/platform/config";

describe("GET /health", () => {
  it("replies that the API is up", async () => {
    const server = await createApi(loadEnv({ NODE_ENV: "test" }));

    const reply = await server.inject({ method: "GET", url: "/health" });

    expect(reply.statusCode).toBe(200);
    expect(reply.json()).toMatchObject({ status: "ok" });
    await server.close();
  });
});
