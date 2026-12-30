import { mkdir, mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/core/config";
import { videoFolder } from "@/core/storage";
import { readWantedQualities } from "@/features/settings";
import * as conversionRepository from "../conversionRepository";
import { convertVideo } from "../conversionService";
import { encodeQuality } from "../encodeQuality";
import { inspectVideo } from "../inspectVideo";

vi.mock("../conversionRepository");
vi.mock("../encodeQuality", () => ({ encodeQuality: vi.fn(), PLAYLIST_NAME: "index.m3u8" }));
vi.mock("../inspectVideo");
vi.mock("@/features/settings", () => ({ readWantedQualities: vi.fn() }));

const VIDEO_ID = "0197a0c0-0000-7000-8000-000000000001";
const TICKET = { jobId: "job", videoId: VIDEO_ID, uploadId: "new-upload", sourcePath: "file", finishedQualities: [] };
const FULL_HD = { widthPixels: 1920, heightPixels: 1080, durationSeconds: 20, framesPerSecond: 25, hasAudio: true };
const ENCODED = {
  widthPixels: 1,
  heightPixels: 1,
  codecs: "",
  peakBitsPerSecond: 1,
  averageBitsPerSecond: 1,
  sizeBytes: 1,
};

let scratch: string;
let events: string[];

function convert(attemptsMade = 0) {
  type Job = Parameters<typeof convertVideo>[0];
  return convertVideo({ data: { jobId: "job" }, attemptsMade, ["opts"]: { attempts: 3 } } as Job);
}

beforeAll(async () => {
  scratch = await mkdtemp(join(tmpdir(), "kissa-conversion-"));
  env.MEDIA_ROOT = join(scratch, "media");
  env.UPLOAD_ROOT = join(scratch, "uploads");
});

afterAll(() => rm(scratch, { recursive: true, force: true }));

beforeEach(async () => {
  vi.resetAllMocks();
  events = [];
  await mkdir(join(videoFolder(VIDEO_ID), "old-upload"), { recursive: true });
  vi.mocked(inspectVideo).mockResolvedValue(FULL_HD);
  vi.mocked(readWantedQualities).mockResolvedValue([480, 720, 1080]);
  vi.mocked(conversionRepository.startJob).mockResolvedValue(TICKET);
  vi.mocked(conversionRepository.doesVideoExist).mockResolvedValue(true);
  vi.mocked(encodeQuality).mockImplementation(async ({ plan }) => {
    events.push(`made ${plan.name}`);
    return ENCODED;
  });
  vi.mocked(conversionRepository.publishVideo).mockImplementation(async ({ qualities }) => {
    events.push(`published ${qualities.map((quality) => quality.qualityPixels).join(" and ")}`);
  });
});

describe("when a video goes live", () => {
  it("waits for 720p, then adds 1080p", async () => {
    await convert();

    expect(events).toEqual(["made 480p", "made 720p", "published 480 and 720", "made 1080p", "published 1080"]);
  });

  it("goes live with 480p when 720p is turned off", async () => {
    vi.mocked(readWantedQualities).mockResolvedValue([480, 1080]);
    await convert();

    expect(events).toEqual(["made 480p", "published 480", "made 1080p", "published 1080"]);
  });

  it("goes live with the only quality a small original allows", async () => {
    vi.mocked(inspectVideo).mockResolvedValue({ ...FULL_HD, widthPixels: 640, heightPixels: 360 });
    await convert();

    expect(events).toEqual(["made 480p", "published 480"]);
  });
});

describe("when a conversion fails", () => {
  it("publishes nothing and keeps the old files when 720p fails", async () => {
    vi.mocked(encodeQuality).mockResolvedValueOnce(ENCODED).mockRejectedValueOnce(new Error("stopped"));

    await expect(convert()).rejects.toThrow("stopped");
    expect(conversionRepository.publishVideo).not.toHaveBeenCalled();
    expect(conversionRepository.waitForRetry).toHaveBeenCalledWith("job", "stopped");
    expect(await readdir(videoFolder(VIDEO_ID))).toContain("old-upload");
  });

  it("makes only what is missing when it tries again after going live", async () => {
    vi.mocked(conversionRepository.startJob).mockResolvedValue({ ...TICKET, finishedQualities: [480, 720] });
    await convert(1);

    expect(events).toEqual(["made 1080p", "published 1080"]);
  });

  it("removes the old files once everything is done", async () => {
    await convert();

    expect(await readdir(videoFolder(VIDEO_ID))).not.toContain("old-upload");
  });
});
