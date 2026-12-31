import { randomUUID } from "node:crypto";
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { env } from "@/core/config";
import { resolveInside } from "./resolveInside";
import type { KeptFile } from "./types/media";

const _BYTES_PER_MEGABYTE = 1_048_576;
const _HALF_WRITTEN = ".part";

let _sizesOldestFirst: Promise<Map<string, number>> | null = null;

function _keptPathOf(filePath: string): string {
  return resolveInside(env.KEPT_FILES_ROOT, relative(resolve(env.MEDIA_ROOT), resolve(filePath)));
}

async function _describe(path: string): Promise<KeptFile> {
  const { size: sizeBytes, mtimeMs: keptAt } = await stat(path);
  return { path, sizeBytes, keptAt };
}

async function _readSizes(): Promise<Map<string, number>> {
  const root = resolve(env.KEPT_FILES_ROOT);
  await mkdir(root, { recursive: true });
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const paths = entries.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
  const halfWritten = paths.filter((path) => path.endsWith(_HALF_WRITTEN));
  await Promise.all(halfWritten.map((path) => rm(path, { force: true })));
  const files = await Promise.all(paths.filter((path) => !path.endsWith(_HALF_WRITTEN)).map(_describe));
  const oldestFirst = files.toSorted((first, second) => first.keptAt - second.keptAt);
  return new Map(oldestFirst.map(({ path, sizeBytes }) => [path, sizeBytes]));
}

function _sizes(): Promise<Map<string, number>> {
  _sizesOldestFirst ??= _readSizes();
  return _sizesOldestFirst;
}

async function _makeRoom(sizes: Map<string, number>): Promise<void> {
  const mostBytes = env.KEPT_FILES_MEGABYTES * _BYTES_PER_MEGABYTE;
  let keptBytes = [...sizes.values()].reduce((total, sizeBytes) => total + sizeBytes, 0);
  const unwanted: string[] = [];
  for (const [path, sizeBytes] of sizes) {
    if (keptBytes <= mostBytes) break;
    keptBytes -= sizeBytes;
    unwanted.push(path);
  }
  for (const path of unwanted) sizes.delete(path);
  await Promise.all(unwanted.map((path) => rm(path, { force: true })));
}

export async function readKeptFile(filePath: string): Promise<Buffer | null> {
  const path = _keptPathOf(filePath);
  const sizes = await _sizes();
  const sizeBytes = sizes.get(path);
  if (sizeBytes === undefined) return null;
  sizes.delete(path);
  sizes.set(path, sizeBytes);
  try {
    return await readFile(path);
  } catch {
    sizes.delete(path);
    return null;
  }
}

export async function keepFile(filePath: string, contents: Buffer): Promise<void> {
  if (env.KEPT_FILES_MEGABYTES === 0) return;
  const path = _keptPathOf(filePath);
  const sizes = await _sizes();
  if (sizes.has(path)) return;
  const halfWrittenPath = `${path}.${randomUUID()}${_HALF_WRITTEN}`;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(halfWrittenPath, contents);
  await rename(halfWrittenPath, path);
  sizes.set(path, contents.length);
  await _makeRoom(sizes);
}

export async function forgetKeptFiles(fileOrFolderPath: string): Promise<void> {
  const path = _keptPathOf(fileOrFolderPath);
  const sizes = await _sizes();
  const unwanted = [...sizes.keys()].filter((kept) => kept === path || kept.startsWith(`${path}${sep}`));
  for (const kept of unwanted) sizes.delete(kept);
  await rm(path, { recursive: true, force: true });
}
