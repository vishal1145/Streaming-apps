import { database } from "@/core/database";
import type { Prisma } from "@/core/database";
import type { PageWindow } from "@/shared/types";
import type { TitlesQuery } from "./types/catalog";

const _ANY_CASE = "insensitive" as const;
const _WATCHABLE = { status: "LIVE", videos: { some: { status: "READY" } } } as const;

const _FIRST_TO_LAST: Prisma.VideoOrderByWithRelationInput[] = [{ kind: "asc" }, { episodeNumber: "asc" }];

const _CARD_DETAILS = {
  id: true,
  slug: true,
  name: true,
  kind: true,
  openingLine: true,
  synopsis: true,
  language: true,
  themeColor: true,
  posterPath: true,
  backdropPath: true,
  posterFocusPercent: true,
  categories: { select: { category: { select: { name: true } } } },
  videos: {
    where: { status: "READY" },
    orderBy: _FIRST_TO_LAST,
    select: {
      id: true,
      kind: true,
      name: true,
      episodeNumber: true,
      durationSeconds: true,
      needsAccount: true,
      subtitles: { select: { label: true }, orderBy: { label: "asc" } },
    },
  },
} as const;

function _matching({ search, kind, category, language }: TitlesQuery) {
  const contains = search === undefined ? undefined : { contains: search, mode: _ANY_CASE };
  return {
    ..._WATCHABLE,
    kind,
    ...(language && { language: { equals: language, mode: _ANY_CASE } }),
    ...(category && { categories: { some: { category: { name: { equals: category, mode: _ANY_CASE } } } } }),
    ...(contains && {
      OR: [
        { name: contains },
        { synopsis: contains },
        { language: contains },
        { categories: { some: { category: { name: contains } } } },
      ],
    }),
  };
}

export async function findTitles(query: TitlesQuery, window: PageWindow) {
  const where = _matching(query);
  return Promise.all([
    database.title.findMany({ ...window, where, orderBy: { publishedAt: "desc" }, select: _CARD_DETAILS }),
    database.title.count({ where }),
  ]);
}

export async function findTitleBySlug(slug: string) {
  return database.title.findFirst({ where: { ..._WATCHABLE, slug }, select: _CARD_DETAILS });
}

export async function findVisibleRows() {
  return database.homeRow.findMany({
    where: { isVisible: true },
    orderBy: { position: "asc" },
    include: { titles: { where: { title: _WATCHABLE }, orderBy: { position: "asc" }, select: { titleId: true } } },
  });
}

export async function findNewestIds(howMany: number): Promise<string[]> {
  const titles = await database.title.findMany({
    where: _WATCHABLE,
    orderBy: { publishedAt: "desc" },
    take: howMany,
    select: { id: true },
  });
  return titles.map((title) => title.id);
}

export async function findIdsInCategory(categoryId: string, howMany: number): Promise<string[]> {
  const titles = await database.title.findMany({
    where: { ..._WATCHABLE, categories: { some: { categoryId } } },
    orderBy: { publishedAt: "desc" },
    take: howMany,
    select: { id: true },
  });
  return titles.map((title) => title.id);
}

export async function findMostWatchedIds(since: Date, howMany: number): Promise<string[]> {
  const rows = await database.$queryRaw<{ id: string }[]>`
    SELECT titles.id
    FROM watch_sessions
    JOIN videos ON videos.id = watch_sessions.video_id
    JOIN titles ON titles.id = videos.title_id
    WHERE watch_sessions.started_at >= ${since} AND titles.status = 'LIVE'
    GROUP BY titles.id
    ORDER BY count(*) DESC, max(watch_sessions.started_at) DESC
    LIMIT ${howMany}`;
  return rows.map((row) => row.id);
}
