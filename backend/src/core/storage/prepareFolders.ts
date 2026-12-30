import { mkdir } from "node:fs/promises";
import { resolveInside } from "./resolveInside";
import { artworkFolder, uploadFolder } from "./storageFolders";
import { env } from "@/core/config";

export async function prepareFolders(): Promise<void> {
  const folders = [artworkFolder(), uploadFolder(), resolveInside(env.MEDIA_ROOT, "videos")];
  await Promise.all(folders.map((folder) => mkdir(folder, { recursive: true })));
}
