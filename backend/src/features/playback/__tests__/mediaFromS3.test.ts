import { Readable } from "node:stream";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { buildServer } from "@/app/buildServer";
import { env } from "@/core/config";
import type { ApiServer } from "@/core/http";
import { signLink } from "@/core/storage";
import * as storedFile from "@/core/storage/storedFile";

vi.mock("@/core/storage/storedFile");
vi.mock("@/features/auth/identifyCaller", () => ({ identifyCaller: async () => undefined }));

const VIDEO_ID = "0197a0c0-0000-7000-8000-000000000001";
const PART = "part of the video";

let server: ApiServer;

function open(filePath: string, signature = signLink(`videos/${VIDEO_ID}`, new Date(Date.now() + 60_000))) {
  return server.inject({
    url: `/media/${signature}/${VIDEO_ID}/files/${filePath}`,
    headers: { origin: env.WEB_ORIGIN },
  });
}

beforeAll(async () => {
  env.STORAGE_PROVIDER = "s3";
  vi.mocked(storedFile.openStoredFile).mockImplementation(async () => ({
    contents: Readable.from([PART]),
    contentType: "video/iso.segment",
    sizeBytes: PART.length,
  }));
  server = await buildServer();
});

afterAll(async () => {
  env.STORAGE_PROVIDER = "local";
  await server.close();
});

describe("playing from S3", () => {
  it("sends the video itself, so the browser never sees an S3 address", async () => {
    const reply = await open("upload/720p/chunk-00000.m4s");

    expect(reply.statusCode).toBe(200);
    expect(reply.body).toBe(PART);
    expect(reply.headers).toMatchObject({
      "content-type": "video/iso.segment",
      "content-length": String(PART.length),
      "access-control-allow-origin": env.WEB_ORIGIN,
    });
    expect(JSON.stringify(reply.headers)).not.toContain("amazonaws");
  });

  it("opens nothing for a link that is not valid", async () => {
    vi.mocked(storedFile.openStoredFile).mockClear();

    expect((await open("upload/720p/chunk-00000.m4s", "9999999999.forged")).statusCode).toBe(403);
    expect(storedFile.openStoredFile).not.toHaveBeenCalled();
  });

  it("cannot reach another video's files", async () => {
    expect((await open("..%2f0197a0c0-0000-7000-8000-000000000002%2fchunk.m4s")).statusCode).toBe(400);
  });
});
