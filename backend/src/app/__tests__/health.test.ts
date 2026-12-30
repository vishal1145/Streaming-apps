import { describe, expect, it } from "vitest";
import { buildServer } from "@/app/buildServer";

describe("GET /health", () => {
  it("replies that the API is up", async () => {
    const server = await buildServer();

    const reply = await server.inject({ method: "GET", url: "/health" });

    expect(reply.statusCode).toBe(200);
    expect(reply.json().data).toMatchObject({ status: "ok" });
    await server.close();
  });
});
