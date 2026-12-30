import { rm } from "node:fs/promises";
import { notFound } from "@/core/error-handling";
import { artworkAddress, artworkFolder, resolveInside, videoFolder } from "@/core/storage";
import { recordChange } from "@/features/audit-log";
import { slugify } from "@/shared/lib";
import { titleNeedsVideo } from "./titleErrors";
import * as titleRepository from "./titleRepository";
import type { FoundTitle } from "./types/found";
import type { EditorialStatus, NewTitle, TitleChange } from "./types/title";

const _USUAL_LANGUAGE = "Hindi";
const _STORED_STATUS = { PUBLISHED: "LIVE", DRAFT: "DRAFT", ARCHIVED: "HIDDEN" } as const;
const _ACTION_BY_STATUS = { PUBLISHED: "published", DRAFT: "took down", ARCHIVED: "archived" } as const;

function _editorialStatus({ status, videos }: FoundTitle): EditorialStatus {
  if (status === "LIVE") return "PUBLISHED";
  if (status === "HIDDEN") return "ARCHIVED";
  if (videos.some((video) => video.status === "FAILED")) return "FAILED";
  return videos.some((video) => video.status === "PROCESSING") ? "CONVERTING" : "DRAFT";
}

function _describe(title: FoundTitle, viewCount: number) {
  const { categories, videos, _count, posterPath, backdropPath, ...details } = title;
  const mainVideos = videos.filter((video) => video.kind !== "TRAILER");
  const longest = Math.max(0, ...mainVideos.map((video) => video.durationSeconds));
  return {
    ...details,
    status: _editorialStatus(title),
    category: categories[0]?.category.name ?? null,
    posterUrl: artworkAddress(posterPath),
    backdropUrl: artworkAddress(backdropPath),
    videoCount: details.kind === "SERIES" ? mainVideos.length : videos.length,
    runtimeSeconds: longest > 0 ? longest : null,
    viewCount,
    likeCount: _count.likes,
    commentCount: _count.comments,
  };
}

export async function listTitles() {
  const [titles, views] = await Promise.all([titleRepository.findTitles(), titleRepository.countViews()]);
  return titles.map((title) => _describe(title, views.get(title.id) ?? 0));
}

export async function readTitle(titleId: string) {
  const [title, views] = await Promise.all([titleRepository.findTitle(titleId), titleRepository.countViews()]);
  if (title === null) throw notFound("That title");
  return _describe(title, views.get(titleId) ?? 0);
}

async function _freeSlug(name: string): Promise<string> {
  const slug = slugify(name) || "title";
  if (!(await titleRepository.isSlugTaken(slug))) return slug;
  return `${slug}-${Date.now().toString(36)}`;
}

export async function createTitle({ name, kind }: NewTitle, actorId: string) {
  const titleId = await titleRepository.createTitle({
    name,
    kind,
    slug: await _freeSlug(name),
    language: _USUAL_LANGUAGE,
    releaseYear: new Date().getFullYear(),
  });
  await recordChange({ actorId, action: "added", subjectKind: "title", subjectId: titleId, summary: name });
  return { id: titleId };
}

export async function changeTitle(titleId: string, change: TitleChange, actorId: string): Promise<void> {
  const { status, category, ...details } = change;
  if (status === "PUBLISHED" && !(await titleRepository.hasPlayableVideo(titleId))) throw titleNeedsVideo();

  await titleRepository.changeTitle(titleId, {
    ...details,
    ...(status && { status: _STORED_STATUS[status] }),
    ...(status === "PUBLISHED" && { publishedAt: new Date() }),
  });
  if (category !== undefined) await titleRepository.setCategory(titleId, category);
  if (details.kind !== undefined) await titleRepository.setNeedsAccount(titleId, details.kind !== "SHORT");

  const changed = await readTitle(titleId);
  const action = status ? _ACTION_BY_STATUS[status] : "edited";
  await recordChange({ actorId, action, subjectKind: "title", subjectId: titleId, summary: changed.name });
}

export async function deleteTitle(titleId: string, actorId: string): Promise<void> {
  const { name, videos, posterPath, backdropPath } = await titleRepository.deleteTitle(titleId);
  const artwork = [posterPath, backdropPath].filter((fileName) => fileName !== null);
  await Promise.all([
    ...videos.map((video) => rm(videoFolder(video.id), { recursive: true, force: true })),
    ...artwork.map((fileName) => rm(resolveInside(artworkFolder(), fileName), { force: true })),
  ]);
  await recordChange({ actorId, action: "deleted", subjectKind: "title", subjectId: titleId, summary: name });
}
