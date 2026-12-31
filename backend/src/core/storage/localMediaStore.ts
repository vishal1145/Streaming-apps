import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { MediaStore } from "./interfaces/MediaStore";

export const localMediaStore: MediaStore = {
  async saveFile(filePath, contents) {
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, contents);
  },

  publishFile: async () => undefined,

  publishFolder: async () => 0,

  removeWorkingCopy: async () => undefined,

  async removeFile(filePath) {
    await rm(filePath, { force: true });
  },

  async removeFolder(folderPath) {
    await rm(folderPath, { recursive: true, force: true });
  },

  async removeOtherFolders(folderPath, namesToKeep) {
    const names = await readdir(folderPath);
    const others = names.filter((name) => !namesToKeep.includes(name));
    await Promise.all(others.map((name) => rm(join(folderPath, name), { recursive: true, force: true })));
  },
};
