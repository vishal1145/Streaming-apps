import type { Job } from "bullmq";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { alreadyExists, notFound, signInRequired } from "../commonErrors";
import { describeError } from "../describeError";
import { sendErrorReply } from "../httpErrorHandler";
import { guardJob } from "../jobErrorHandler";
import { reportError } from "../reportError";

vi.mock("../reportError", () => ({ reportError: vi.fn() }));

const JOB = {} as Job<unknown>;

function databaseError(name: string, code?: string) {
  return Object.assign(new Error('relation "users" violates constraint users_email_key'), { name, code });
}

describe("describeError", () => {
  it("keeps the code, kind and message of a predefined error", () => {
    expect(describeError(notFound("Title"))).toMatchObject({
      statusCode: 404,
      code: "NOT_FOUND",
      kind: "notFound",
      message: "Title was not found.",
    });
    expect(describeError(signInRequired())).toMatchObject({ statusCode: 401, code: "SIGN_IN_REQUIRED" });
  });

  it("translates a duplicate, a missing row and a row still in use", () => {
    expect(describeError(databaseError("PrismaClientKnownRequestError", "P2002"))).toMatchObject({
      statusCode: 409,
      code: "ALREADY_EXISTS",
    });
    expect(describeError(databaseError("PrismaClientKnownRequestError", "P2025"))).toMatchObject({
      statusCode: 404,
      code: "NOT_FOUND",
    });
    expect(describeError(databaseError("PrismaClientKnownRequestError", "P2003"))).toMatchObject({
      statusCode: 409,
      code: "STILL_IN_USE",
    });
  });

  it("calls a lost database connection temporary, however it surfaces", () => {
    const refused = Object.assign(new Error("connect ECONNREFUSED 127.0.0.1:5432"), { code: "ECONNREFUSED" });
    const wrapped = Object.assign(new Error("adapter failed"), {
      name: "DriverAdapterError",
      cause: { code: "ECONNREFUSED" },
    });

    expect(describeError(refused)).toMatchObject({ statusCode: 503, code: "TEMPORARILY_UNAVAILABLE" });
    expect(describeError(wrapped)).toMatchObject({ statusCode: 503 });
    expect(describeError(databaseError("PrismaClientInitializationError"))).toMatchObject({ statusCode: 503 });
  });

  it("never repeats what the database said", () => {
    const description = describeError(databaseError("PrismaClientKnownRequestError", "P2002"));

    expect(description.message).not.toContain("users_email_key");
  });

  it("hides everything about an unknown failure", () => {
    expect(describeError(new Error("secret detail"))).toEqual({
      statusCode: 500,
      code: "INTERNAL_ERROR",
      kind: "internal",
      message: "The server ran into a problem. Please try again shortly.",
    });
    expect(describeError("just a string")).toMatchObject({ statusCode: 500 });
  });
});

describe("sendErrorReply", () => {
  function replyRecorder() {
    const sent: { statusCode?: number; body?: unknown } = {};
    const reply = {
      status(statusCode: number) {
        sent.statusCode = statusCode;
        return { send: (body: unknown) => (sent.body = body) };
      },
    };
    return { sent, reply };
  }

  it("logs a server failure but not a refused request", () => {
    const log = { error: vi.fn() };
    const { sent, reply } = replyRecorder();

    sendErrorReply(alreadyExists("That name"), { id: "request-1", log }, reply);
    expect(log.error).not.toHaveBeenCalled();
    expect(sent).toMatchObject({
      statusCode: 409,
      body: { error: { code: "ALREADY_EXISTS", requestId: "request-1" } },
    });

    sendErrorReply(new Error("boom"), { id: "request-2", log }, reply);
    expect(log.error).toHaveBeenCalledOnce();
    expect(sent.body).toMatchObject({ error: { code: "INTERNAL_ERROR", requestId: "request-2" } });
  });
});

describe("guardJob", () => {
  beforeEach(() => {
    vi.mocked(reportError).mockClear();
  });

  it("reports a failed job and lets the queue retry it", async () => {
    const crash = new Error("ffmpeg exited with code 1");
    const guarded = guardJob("transcoding", () => Promise.reject(crash));

    await expect(guarded(JOB)).rejects.toBe(crash);
    expect(reportError).toHaveBeenCalledWith(crash, "The transcoding job failed.");
  });

  it("stops retrying a job that can never succeed", async () => {
    const guarded = guardJob("transcoding", () => Promise.reject(notFound("Video")));

    await expect(guarded(JOB)).rejects.toMatchObject({ name: "UnrecoverableError", message: "Video was not found." });
  });

  it("leaves a job that succeeds alone", async () => {
    await guardJob("transcoding", () => Promise.resolve())(JOB);
    expect(reportError).not.toHaveBeenCalled();
  });
});
