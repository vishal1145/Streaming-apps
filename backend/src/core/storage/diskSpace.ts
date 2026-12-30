import { statfs } from "node:fs/promises";
import { resolve } from "node:path";
import { env } from "@/core/config";
import type { DiskSpace } from "./types/disk";

export async function readDiskSpace(): Promise<DiskSpace> {
  const { blocks, bavail, bsize } = await statfs(resolve(env.MEDIA_ROOT));
  return { totalBytes: blocks * bsize, freeBytes: bavail * bsize };
}
