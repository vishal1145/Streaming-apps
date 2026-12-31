import { beforeEach, describe, expect, it, vi } from "vitest";
import { checkQueue } from "@/core/queue";
import { buildServer } from "../buildServer";
import { startScheduler } from "../scheduler";
import { startAll } from "../startAll";
import { startWorker } from "../worker";

vi.mock("@/core/queue", () => ({ checkQueue: vi.fn() }));
vi.mock("../buildServer", () => ({ buildServer: vi.fn() }));
vi.mock("../scheduler", () => ({ startScheduler: vi.fn() }));
vi.mock("../worker", () => ({ startWorker: vi.fn() }));

let events: string[];

function note(event: string) {
  return async () => {
    events.push(event);
  };
}

function partCalled(name: string) {
  return async () => {
    events.push(`${name} started`);
    return { finish: note(`${name} finished`), stopNow: note(`${name} stopped`) };
  };
}

beforeEach(() => {
  events = [];
  vi.mocked(checkQueue).mockImplementation(note("Redis answered"));
  vi.mocked(startWorker).mockImplementation(partCalled("worker"));
  vi.mocked(startScheduler).mockImplementation(partCalled("scheduler"));
  const server = { listen: note("API started"), close: note("API closed") };
  vi.mocked(buildServer).mockResolvedValue(server as never);
});

describe("starting everything with one command", () => {
  it("starts the parts one after another", async () => {
    await startAll();

    expect(events).toEqual(["Redis answered", "worker started", "API started", "scheduler started"]);
  });

  it("lets the worker finish before the API closes the connections", async () => {
    const running = await startAll();
    events = [];
    await running.finish();

    expect(events).toEqual(["scheduler finished", "worker finished", "API closed"]);
  });

  it("starts no API when Redis or the worker cannot start", async () => {
    vi.mocked(startWorker).mockRejectedValue(new Error("ffmpeg is not installed"));
    await expect(startAll()).rejects.toThrow("ffmpeg");
    expect(events).not.toContain("API started");

    vi.mocked(checkQueue).mockRejectedValue(new Error("Redis does not answer"));
    await expect(startAll()).rejects.toThrow("Redis");
    expect(events).not.toContain("API started");
  });
});
