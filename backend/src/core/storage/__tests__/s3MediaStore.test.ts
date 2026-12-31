import { mkdir, mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { text } from "node:stream/consumers";
import { NoSuchKey, S3Client } from "@aws-sdk/client-s3";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/core/config";
import { readKeptFile } from "../keptFiles";
import { mediaStore } from "../mediaStore";
import { openStoredFile } from "../storedFile";

type SentCommand = {
  constructor: { name: string };
  input: { Key?: string; Prefix?: string; ContentType?: string; Delete?: { Objects: { Key: string }[] } };
};

const LOCAL = { ...env };
const files = new Map<string, string | undefined>();
let scratch: string;

async function answerAsS3({ constructor, input }: SentCommand) {
  const { Key: key = "", Prefix: prefix = "" } = input;
  switch (constructor.name) {
    case "PutObjectCommand":
      files.set(key, input.ContentType);
      return {};
    case "GetObjectCommand":
      if (!files.has(key)) throw new NoSuchKey({ message: "missing", $metadata: {} });
      return { Body: Readable.from(["contents"]), ContentLength: 8 };
    case "DeleteObjectCommand":
      files.delete(key);
      return {};
    case "DeleteObjectsCommand":
      for (const file of input.Delete?.Objects ?? []) files.delete(file.Key);
      return {};
    default:
      return { Contents: [...files.keys()].filter((name) => name.startsWith(prefix)).map((name) => ({ Key: name })) };
  }
}

function media(...pathParts: string[]) {
  return join(env.MEDIA_ROOT, ...pathParts);
}

beforeAll(async () => {
  scratch = await mkdtemp(join(tmpdir(), "kissa-s3-"));
  Object.assign(env, {
    STORAGE_PROVIDER: "s3",
    MEDIA_ROOT: join(scratch, "media"),
    KEPT_FILES_ROOT: join(scratch, "kept"),
    S3_REGION: "ap-south-1",
    S3_BUCKET: "films",
    S3_FOLDER: "kissa",
    S3_ACCESS_KEY_ID: "test-id",
    S3_SECRET_ACCESS_KEY: "test-secret",
  });
  vi.spyOn(S3Client.prototype, "send").mockImplementation(answerAsS3 as never);
});

afterAll(async () => {
  vi.restoreAllMocks();
  Object.assign(env, LOCAL);
  await rm(scratch, { recursive: true, force: true });
});

beforeEach(() => files.clear());

describe("storing media in S3", () => {
  it("sends a whole folder with the right types, and can remove the working copy", async () => {
    await mkdir(media("videos", "one", "720p"), { recursive: true });
    await writeFile(media("videos", "one", "720p", "index.m3u8"), "list");
    await writeFile(media("videos", "one", "720p", "chunk-00000.m4s"), "video");

    expect(await mediaStore().publishFolder(media("videos", "one"))).toBe(2);
    expect(Object.fromEntries(files)).toEqual({
      "kissa/videos/one/720p/index.m3u8": "application/vnd.apple.mpegurl",
      "kissa/videos/one/720p/chunk-00000.m4s": "video/iso.segment",
    });

    await mediaStore().removeWorkingCopy(media("videos", "one"));
    await expect(stat(media("videos", "one"))).rejects.toThrow();
    expect(files.size).toBe(2);
  });

  it("removes one video without touching another whose name starts the same", async () => {
    await mediaStore().saveFile(media("videos", "one", "a.vtt"), "text");
    await mediaStore().saveFile(media("videos", "one-more", "a.vtt"), "text");
    await mediaStore().removeFolder(media("videos", "one"));

    expect([...files.keys()]).toEqual(["kissa/videos/one-more/a.vtt"]);
  });

  it("removes older uploads but keeps the new one and the subtitles", async () => {
    for (const folder of ["old", "new", "subtitles"]) {
      await mediaStore().saveFile(media("videos", "one", folder, "file.vtt"), "text");
    }
    await mediaStore().removeOtherFolders(media("videos", "one"), ["new", "subtitles"]);

    expect([...files.keys()]).toEqual(["kissa/videos/one/new/file.vtt", "kissa/videos/one/subtitles/file.vtt"]);
  });

  it("never touches anything outside the media folder, or all of it at once", async () => {
    await expect(mediaStore().removeFolder(env.MEDIA_ROOT)).rejects.toThrow("not allowed");
    await expect(mediaStore().removeFolder(join(env.MEDIA_ROOT, "..", "other"))).rejects.toThrow("not allowed");
  });
});

describe("reading media from S3", () => {
  it("opens a file, and says so when it is missing", async () => {
    await mediaStore().saveFile(media("artwork", "poster.webp"), "image");

    const opened = await openStoredFile(media("artwork", "poster.webp"));
    expect(opened).toMatchObject({ contentType: "image/webp", sizeBytes: 8 });
    expect(await text(opened.contents)).toBe("contents");
    await expect(openStoredFile(media("artwork", "none.webp"))).rejects.toMatchObject({ kind: "notFound" });
  });

  it("asks S3 only once for a file that is watched again", async () => {
    await mediaStore().saveFile(media("videos", "one", "chunk.m4s"), "video");
    await text((await openStoredFile(media("videos", "one", "chunk.m4s"))).contents);
    await vi.waitFor(async () => expect(await readKeptFile(media("videos", "one", "chunk.m4s"))).not.toBeNull());
    files.clear();

    const again = await openStoredFile(media("videos", "one", "chunk.m4s"));
    expect(again).toMatchObject({ contentType: "video/iso.segment", sizeBytes: 8 });
    expect(await text(again.contents)).toBe("contents");
  });
});
