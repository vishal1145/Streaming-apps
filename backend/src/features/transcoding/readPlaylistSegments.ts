import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import type { PlaylistSegment } from "./types/conversion";

const _SEGMENT_LINES = /#EXTINF:(?<duration>[\d.]+),.*\r?\n(?<fileName>[^#\r\n]+)/gu;

export async function readPlaylistSegments(folder: string, playlistName: string): Promise<PlaylistSegment[]> {
  const playlist = await readFile(join(folder, playlistName), "utf8");
  return Promise.all(
    [...playlist.matchAll(_SEGMENT_LINES)].map(async ({ groups }) => ({
      durationSeconds: Number(groups?.["duration"]),
      sizeBytes: (await stat(join(folder, (groups?.["fileName"] ?? "").trim()))).size,
    })),
  );
}
