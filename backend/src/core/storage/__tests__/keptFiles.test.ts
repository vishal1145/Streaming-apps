import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/core/config";
import * as keptFiles from "../keptFiles";

const LOCAL = { ...env };
const HALF_A_MEGABYTE = Buffer.alloc(524_288);
let scratch: string;
let kept: typeof keptFiles;

function media(...pathParts: string[]) {
  return join(env.MEDIA_ROOT, "videos", ...pathParts);
}

async function restart() {
  vi.resetModules();
  const { env: freshEnv } = await import("@/core/config");
  Object.assign(freshEnv, env);
  kept = await import("../keptFiles");
}

beforeAll(async () => {
  scratch = await mkdtemp(join(tmpdir(), "kissa-kept-"));
});

afterAll(async () => {
  Object.assign(env, LOCAL);
  await rm(scratch, { recursive: true, force: true });
});

beforeEach(async () => {
  Object.assign(env, { MEDIA_ROOT: join(scratch, "media"), KEPT_FILES_ROOT: join(scratch, "kept") });
  env.KEPT_FILES_MEGABYTES = 1;
  await rm(env.KEPT_FILES_ROOT, { recursive: true, force: true });
  await restart();
});

describe("keeping copies of media files", () => {
  it("gives back what it kept, also after a restart", async () => {
    expect(await kept.readKeptFile(media("one", "chunk.m4s"))).toBeNull();
    await kept.keepFile(media("one", "chunk.m4s"), Buffer.from("video"));
    await restart();

    expect(String(await kept.readKeptFile(media("one", "chunk.m4s")))).toBe("video");
  });

  it("stays inside its limit by dropping what was watched longest ago", async () => {
    await kept.keepFile(media("one", "a.m4s"), HALF_A_MEGABYTE);
    await kept.keepFile(media("one", "b.m4s"), HALF_A_MEGABYTE);
    await kept.readKeptFile(media("one", "a.m4s"));
    await kept.keepFile(media("one", "c.m4s"), HALF_A_MEGABYTE);

    expect(await kept.readKeptFile(media("one", "b.m4s"))).toBeNull();
    expect(await kept.readKeptFile(media("one", "a.m4s"))).not.toBeNull();
    expect(await kept.readKeptFile(media("one", "c.m4s"))).not.toBeNull();
  });

  it("forgets a removed video, but not one whose name starts the same", async () => {
    await kept.keepFile(media("one", "a.m4s"), Buffer.from("video"));
    await kept.keepFile(media("one-more", "a.m4s"), Buffer.from("video"));
    await kept.forgetKeptFiles(media("one"));

    expect(await kept.readKeptFile(media("one", "a.m4s"))).toBeNull();
    expect(await kept.readKeptFile(media("one-more", "a.m4s"))).not.toBeNull();
  });

  it("keeps nothing when the limit is zero", async () => {
    env.KEPT_FILES_MEGABYTES = 0;
    await restart();
    await kept.keepFile(media("one", "a.m4s"), Buffer.from("video"));

    expect(await kept.readKeptFile(media("one", "a.m4s"))).toBeNull();
  });
});
