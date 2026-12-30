import { notFound } from "@/core/error-handling";
import { artworkAddress } from "@/core/storage";
import { buildPage, daysInSeconds, pageWindow, secondsFromNow } from "@/shared/lib";
import * as catalogRepository from "./catalogRepository";
import type { TitlesQuery } from "./types/catalog";
import type { FoundRow, FoundTitle } from "./types/found";

const _TITLES_PER_ROW = 12;
const _TRENDING_DAYS = 7;

function _describe({ categories, videos, posterPath, backdropPath, synopsis, ...title }: FoundTitle) {
  return {
    ...title,
    openingLine: title.openingLine || synopsis,
    category: categories[0]?.category.name ?? null,
    posterUrl: artworkAddress(posterPath ?? backdropPath),
    backdropUrl: artworkAddress(backdropPath ?? posterPath),
    videos: videos.map(({ subtitles, ...video }) => ({
      ...video,
      subtitleLanguages: subtitles.map((subtitle) => subtitle.label),
    })),
  };
}

export async function listTitles(query: TitlesQuery) {
  const [titles, totalItems] = await catalogRepository.findTitles(query, pageWindow(query));
  return buildPage(titles.map(_describe), totalItems, query);
}

export async function readTitle(slug: string) {
  const title = await catalogRepository.findTitleBySlug(slug);
  if (title === null) throw notFound("That title");
  return _describe(title);
}

async function _titleIdsOf(row: FoundRow): Promise<string[]> {
  switch (row.kind) {
    case "NEWEST":
      return catalogRepository.findNewestIds(_TITLES_PER_ROW);
    case "TRENDING":
      return catalogRepository.findMostWatchedIds(secondsFromNow(-daysInSeconds(_TRENDING_DAYS)), _TITLES_PER_ROW);
    case "CATEGORY":
      return row.categoryId === null ? [] : catalogRepository.findIdsInCategory(row.categoryId, _TITLES_PER_ROW);
    default:
      return row.titles.map(({ titleId }) => titleId);
  }
}

export async function readHome() {
  const found = await catalogRepository.findVisibleRows();
  const rows = await Promise.all(
    found.map(async (row) => ({ id: row.id, name: row.name, kind: row.kind, titleIds: await _titleIdsOf(row) })),
  );
  return rows.filter((row) => row.titleIds.length > 0);
}
