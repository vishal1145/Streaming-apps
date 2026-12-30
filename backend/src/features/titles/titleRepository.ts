import { database } from "@/core/database";
import type { TitleChange } from "./types/title";

const _TITLE_DETAILS = {
  id: true,
  name: true,
  kind: true,
  status: true,
  synopsis: true,
  language: true,
  ageRating: true,
  releaseYear: true,
  themeColor: true,
  posterPath: true,
  backdropPath: true,
  updatedAt: true,
  categories: { select: { category: { select: { name: true } } }, take: 1 },
  videos: { select: { kind: true, status: true, durationSeconds: true, episodeNumber: true } },
  _count: { select: { likes: true, comments: true } },
} as const;

export async function findTitles() {
  return database.title.findMany({ orderBy: { updatedAt: "desc" }, select: _TITLE_DETAILS });
}

export async function findTitle(titleId: string) {
  return database.title.findUnique({ where: { id: titleId }, select: _TITLE_DETAILS });
}

export async function countViews(): Promise<ReadonlyMap<string, number>> {
  const rows = await database.$queryRaw<{ title_id: string; views: number }[]>`
    SELECT videos.title_id, count(*)::int AS views
    FROM watch_sessions JOIN videos ON videos.id = watch_sessions.video_id
    GROUP BY videos.title_id`;
  return new Map(rows.map((row) => [row.title_id, row.views]));
}

export async function isSlugTaken(slug: string): Promise<boolean> {
  return (await database.title.count({ where: { slug } })) > 0;
}

export async function createTitle(title: {
  name: string;
  slug: string;
  kind: "FILM" | "SERIES" | "SHORT";
  language: string;
  releaseYear: number;
}): Promise<string> {
  const { id } = await database.title.create({ data: title, select: { id: true } });
  return id;
}

export async function hasPlayableVideo(titleId: string): Promise<boolean> {
  const count = await database.video.count({ where: { titleId, status: "READY", kind: { not: "TRAILER" } } });
  return count > 0;
}

export async function changeTitle(
  titleId: string,
  change: Omit<TitleChange, "status" | "category"> & {
    status?: "DRAFT" | "LIVE" | "HIDDEN";
    publishedAt?: Date;
  },
): Promise<void> {
  await database.title.update({ where: { id: titleId }, data: change });
}

export async function setNeedsAccount(titleId: string, needsAccount: boolean): Promise<void> {
  await database.video.updateMany({ where: { titleId, kind: { not: "TRAILER" } }, data: { needsAccount } });
}

export async function setCategory(titleId: string, categoryName: string): Promise<void> {
  const category = await database.category.findFirstOrThrow({ where: { name: categoryName }, select: { id: true } });
  await database.$transaction([
    database.titleCategory.deleteMany({ where: { titleId } }),
    database.titleCategory.create({ data: { titleId, categoryId: category.id } }),
  ]);
}

export async function deleteTitle(titleId: string) {
  return database.title.delete({
    where: { id: titleId },
    select: { name: true, posterPath: true, backdropPath: true, videos: { select: { id: true } } },
  });
}

export async function changeArtwork(titleId: string, artwork: { posterPath?: string; backdropPath?: string }) {
  await database.title.update({ where: { id: titleId }, data: artwork });
}
