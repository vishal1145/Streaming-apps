import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import type { ApiServer } from "@/core/http";
import type { Role } from "@/shared/types";
import * as playbackRepository from "../playbackRepository";

let caller: { userId: string; role: Role } | null = null;

vi.mock("../playbackRepository");
vi.mock("@/features/auth/identifyCaller", () => ({
  identifyCaller: async (request: { session: unknown }) => {
    request.session = caller;
  },
}));

const VIDEO_ID = "0197a0c0-0000-7000-8000-000000000001";
const OTHER_VIDEO_ID = "0197a0c0-0000-7000-8000-000000000002";
const SESSION_ID = "0197a0c0-0000-7000-8000-000000000003";
const VIEWER = { userId: "viewer", role: "VIEWER" as const };
const FILM = {
  id: VIDEO_ID,
  durationSeconds: 100,
  needsAccount: true,
  isTitleLive: true,
  isReady: true,
  scenes: [],
  seekFrames: null,
};

let server: ApiServer;

function start(videoId = VIDEO_ID) {
  return server.inject({ method: "POST", url: `/playback/videos/${videoId}/start` });
}

function beat(positionSeconds: number) {
  return server.inject({
    method: "POST",
    url: `/playback/sessions/${SESSION_ID}/beat`,
    payload: { positionSeconds },
  });
}

function watchingSince(secondsAgo: number, userId: string | null) {
  vi.mocked(playbackRepository.findWatchSession).mockResolvedValue({
    id: SESSION_ID,
    videoId: VIDEO_ID,
    userId,
    lastBeatAt: new Date(Date.now() - secondsAgo * 1000),
    video: { durationSeconds: 100 },
  });
}

beforeAll(async () => {
  server = await buildServer();
});

afterAll(() => server.close());

beforeEach(() => {
  vi.clearAllMocks();
  caller = null;
  vi.mocked(playbackRepository.findVideo).mockResolvedValue(FILM);
  vi.mocked(playbackRepository.openWatchSession).mockResolvedValue(SESSION_ID);
  vi.mocked(playbackRepository.findPlace).mockResolvedValue(42);
  vi.mocked(playbackRepository.findQualities).mockResolvedValue([]);
});

describe("starting a video", () => {
  it("asks a visitor to sign in for a full film, and lets a short play", async () => {
    expect((await start()).statusCode).toBe(401);

    vi.mocked(playbackRepository.findVideo).mockResolvedValue({ ...FILM, needsAccount: false });
    expect((await start()).statusCode).toBe(200);
  });

  it("starts a signed-in viewer where they stopped", async () => {
    caller = VIEWER;

    expect((await start()).json().data).toMatchObject({ resumeAtSeconds: 42, watchSessionId: SESSION_ID });
  });

  it("prepares a video without counting a view", async () => {
    const address = `/playback/videos/${VIDEO_ID}/prepared`;
    expect((await server.inject({ url: address })).statusCode).toBe(401);

    caller = VIEWER;
    const { data } = (await server.inject({ url: address })).json();
    expect(data).toMatchObject({ resumeAtSeconds: 42, playlistUrl: expect.stringContaining("/main.m3u8") });
    expect(data).not.toHaveProperty("watchSessionId");
    expect(playbackRepository.openWatchSession).not.toHaveBeenCalled();
  });

  it("sends signed addresses of the seek frames, and none when there are no frames", async () => {
    caller = VIEWER;
    expect((await start()).json().data.seekFrames).toBeNull();

    const frames = { secondsBetween: 2, frameWidth: 240, frameHeight: 126, framesPerRow: 10, framesPerSheet: 100 };
    const seekFrames = { ...frames, frameCount: 124, folderPath: "upload/frames" };
    vi.mocked(playbackRepository.findVideo).mockResolvedValue({ ...FILM, seekFrames });
    const { data } = (await start()).json();
    const mediaAddress = data.playlistUrl.replace("/main.m3u8", "");

    expect(data.seekFrames).toEqual({
      ...frames,
      frameCount: 124,
      sheetUrls: [1, 2].map((sheet) => `${mediaAddress}/files/upload/frames/sheet-${sheet}.jpg`),
    });
  });

  it("hides a title that is not live from everyone but admins", async () => {
    vi.mocked(playbackRepository.findVideo).mockResolvedValue({ ...FILM, isTitleLive: false });
    caller = VIEWER;
    expect((await start()).statusCode).toBe(404);

    caller = { userId: "admin", role: "ADMIN" };
    expect((await start()).statusCode).toBe(200);
  });
});

describe("stream links", () => {
  it("open one video only, and stop working when changed", async () => {
    caller = VIEWER;
    const { playlistUrl } = (await start()).json<{ data: { playlistUrl: string } }>().data;
    const { pathname } = new URL(playlistUrl);

    const forThisVideo = await server.inject({ url: pathname });
    const forAnotherVideo = await server.inject({ url: pathname.replace(VIDEO_ID, OTHER_VIDEO_ID) });
    const altered = await server.inject({ url: pathname.replace("/media/", "/media/9") });

    expect(forThisVideo.statusCode).toBe(404);
    expect(forAnotherVideo.statusCode).toBe(403);
    expect(altered.statusCode).toBe(403);
  });

  it("cannot reach files outside the video's own folder", async () => {
    caller = VIEWER;
    const { playlistUrl } = (await start()).json<{ data: { playlistUrl: string } }>().data;
    const folder = new URL(playlistUrl).pathname.replace("main.m3u8", "files/");

    for (const escape of ["..%2f..%2f..%2fpackage.json", "%2e%2e/%2e%2e/package.json", "%2fetc%2fpasswd"]) {
      expect((await server.inject({ url: folder + escape })).statusCode).toBeGreaterThanOrEqual(400);
    }
  });
});

describe("watching", () => {
  it("counts the time that really passed, not what the player claims", async () => {
    caller = VIEWER;
    watchingSince(10, VIEWER.userId);
    await beat(50);
    watchingSince(5000, VIEWER.userId);
    await beat(60);

    expect(vi.mocked(playbackRepository.addWatchedTime).mock.calls.map(([, seconds]) => seconds)).toEqual([10, 20]);
  });

  it("remembers the place, and marks a film finished near its end", async () => {
    caller = VIEWER;
    watchingSince(10, VIEWER.userId);
    await beat(50);
    await beat(97);

    expect(vi.mocked(playbackRepository.savePlace).mock.calls).toEqual([
      [VIEWER.userId, VIDEO_ID, 50, false],
      [VIEWER.userId, VIDEO_ID, 97, true],
    ]);
  });

  it("refuses to change someone else's watching", async () => {
    caller = VIEWER;
    watchingSince(10, "someone-else");

    expect((await beat(50)).statusCode).toBe(403);
  });
});
