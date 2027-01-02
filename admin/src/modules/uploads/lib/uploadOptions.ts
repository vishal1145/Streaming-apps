import type { Category } from "@/entities/category";
import { KIND_LABEL } from "@/entities/title";
import type { TitleChange, TitleKind } from "@/entities/title";
import type { VideoKind } from "@/entities/upload";
import type { NewTitleDraft, TitleMode, UploadFormInput, UploadFormState } from "../types/props";

export const VIDEO_TYPES = ".mp4,.mov,.mkv,.m4v,.webm,video/*";

export const EARLIEST_YEAR = 1900;
export const LATEST_YEAR = 2100;

export const TITLE_MODE_OPTIONS: readonly { value: TitleMode; label: string }[] = [
  { value: "new", label: "New title" },
  { value: "existing", label: "Existing title" },
];

export const KIND_OPTIONS = (Object.keys(KIND_LABEL) as TitleKind[]).map((kind) => ({
  value: kind,
  label: KIND_LABEL[kind],
}));

export const AGE_RATING_OPTIONS = ["All ages", "13 and over", "16 and over", "18 and over"].map((rating) => ({
  value: rating,
  label: rating,
}));

export const PUBLISH_OPTIONS = [
  { value: "DRAFT", label: "Keep as draft" },
  { value: "PUBLISHED", label: "Publish when ready" },
] as const;

export function createInitialDraft(): NewTitleDraft {
  return {
    name: "",
    kind: "FILM",
    ageRating: "All ages",
    language: "",
    releaseYearText: String(new Date().getFullYear()),
    category: "",
    openingLine: "",
    synopsis: "",
    publishStatus: "DRAFT",
  };
}

export function parseYear(text: string): number | undefined {
  const trimmed = text.trim();
  if (trimmed.length === 0) return undefined;
  const parsed = Number(trimmed);
  return Number.isInteger(parsed) && parsed >= EARLIEST_YEAR && parsed <= LATEST_YEAR ? parsed : undefined;
}

export function parsePositiveInt(text: string): number | undefined {
  const trimmed = text.trim();
  if (trimmed.length === 0) return undefined;
  const parsed = Number(trimmed);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function readVideoKind(isTrailer: boolean, isSeries: boolean): VideoKind {
  if (isTrailer) return "TRAILER";
  return isSeries ? "EPISODE" : "FEATURE";
}

export function buildTitleChange(draft: NewTitleDraft, categories: readonly Category[]): TitleChange {
  const language = draft.language.trim();
  const openingLine = draft.openingLine.trim();
  const synopsis = draft.synopsis.trim();
  const releaseYear = parseYear(draft.releaseYearText);
  const isKnownCategory = categories.some((known) => known.name === draft.category);
  return {
    ageRating: draft.ageRating,
    status: draft.publishStatus,
    ...(language && { language }),
    ...(releaseYear !== undefined && { releaseYear }),
    ...(isKnownCategory && { category: draft.category }),
    ...(openingLine && { openingLine }),
    ...(synopsis && { synopsis }),
  };
}

export function yearValidationError(isNewTitle: boolean, releaseYearText: string): string | undefined {
  if (!isNewTitle || releaseYearText.trim().length === 0) return undefined;
  return parseYear(releaseYearText) === undefined
    ? `Enter a year between ${EARLIEST_YEAR} and ${LATEST_YEAR}.`
    : undefined;
}

export function episodeValidationError(isEpisode: boolean, episodeText: string): string | undefined {
  if (!isEpisode || episodeText.trim().length === 0) return undefined;
  return parsePositiveInt(episodeText) === undefined ? "Enter a positive episode number." : undefined;
}

function _hasValidUploadTarget(input: UploadFormInput, isNewTitle: boolean, hasActiveTitle: boolean): boolean {
  return isNewTitle ? input.draft.name.trim().length > 0 : hasActiveTitle;
}

function _isUploadReady(fileCount: number, takesOnlyOne: boolean, hasTarget: boolean, hasErrors: boolean): boolean {
  if (fileCount === 0 || takesOnlyOne) return false;
  return hasTarget && !hasErrors;
}

export function readUploadState(input: UploadFormInput): UploadFormState {
  const activeTitle = input.titles.find((candidate) => candidate.id === input.selectedTitleId) ?? input.titles[0];
  const isNewTitle = input.titleMode === "new" || input.titles.length === 0;
  const effectiveKind = isNewTitle ? input.draft.kind : (activeTitle?.kind ?? "FILM");
  const isSeries = effectiveKind === "SERIES";
  const isEpisode = isSeries && !input.isTrailer;
  const takesOnlyOne = input.fileCount > 1 && !isEpisode;
  const yearError = yearValidationError(isNewTitle, input.draft.releaseYearText);
  const episodeNumber = parsePositiveInt(input.episodeText);
  const episodeError = episodeValidationError(isEpisode, input.episodeText);
  const hasTarget = _hasValidUploadTarget(input, isNewTitle, activeTitle !== undefined);
  const hasErrors = yearError !== undefined || episodeError !== undefined;
  return {
    activeTitle,
    isNewTitle,
    isSeries,
    isEpisode,
    takesOnlyOne,
    yearError,
    episodeNumber,
    episodeError,
    canSubmit: _isUploadReady(input.fileCount, takesOnlyOne, hasTarget, hasErrors),
  };
}
