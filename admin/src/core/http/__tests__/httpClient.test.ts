import { apiUrl } from "@test/apiUrl";
import { server } from "@test/server";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it } from "vitest";
import { onSessionEnded, useSessionStore } from "@/core/auth";
import { httpClient } from "../httpClient";

const ADMIN = { id: "1", email: "admin@kissa.test", displayName: "Asha Rao", role: "ADMIN" as const };

describe("httpClient", () => {
  beforeEach(() => useSessionStore.getState().clear());

  it("returns the reply body", async () => {
    server.use(http.get(apiUrl("/titles"), () => HttpResponse.json([{ id: "1" }])));

    await expect(httpClient.get("/titles")).resolves.toMatchObject({ data: [{ id: "1" }] });
  });

  it("accepts an empty reply", async () => {
    server.use(http.post(apiUrl("/auth/sign-out"), () => new HttpResponse(null, { status: 204 })));

    await expect(httpClient.post("/auth/sign-out")).resolves.toMatchObject({ status: 204 });
  });

  it("turns a failed reply into an error that carries the server's message", async () => {
    server.use(
      http.get(apiUrl("/titles"), () => HttpResponse.json({ error: { message: "Title is locked" } }, { status: 409 })),
    );

    await expect(httpClient.get("/titles")).rejects.toMatchObject({ kind: "conflict", message: "Title is locked" });
  });

  it("reports a network failure in plain words", async () => {
    server.use(http.get(apiUrl("/titles"), () => HttpResponse.error()));

    await expect(httpClient.get("/titles")).rejects.toMatchObject({ kind: "network" });
  });

  it("ends the session when the server says it has expired", async () => {
    useSessionStore.getState().establish(ADMIN);
    const reasons: string[] = [];
    const stopListening = onSessionEnded((reason) => reasons.push(reason));
    server.use(http.get(apiUrl("/titles"), () => new HttpResponse(null, { status: 401 })));

    await expect(httpClient.get("/titles")).rejects.toMatchObject({ kind: "authentication" });
    expect(reasons).toEqual(["expired"]);
    stopListening();
  });

  it("does not end anything when a signed-out visitor gets a 401", async () => {
    const reasons: string[] = [];
    const stopListening = onSessionEnded((reason) => reasons.push(reason));
    server.use(http.post(apiUrl("/auth/email/verify-code"), () => new HttpResponse(null, { status: 401 })));

    await expect(httpClient.post("/auth/email/verify-code")).rejects.toMatchObject({ kind: "authentication" });
    expect(reasons).toEqual([]);
    stopListening();
  });
});
