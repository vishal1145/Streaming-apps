import { countText } from "@/shared/lib/countText";
import { formatDuration } from "@/shared/lib/formatters";
import type { StatusTone } from "@/shared/types";
import type { Title, TitleKind, TitleStatus } from "../types/title";

export const KIND_LABEL: Readonly<Record<TitleKind, string>> = { FILM: "Film", SERIES: "Series", SHORT: "Short" };

export const STATUS_LABEL: Readonly<Record<TitleStatus, string>> = {
  PUBLISHED: "Live",
  DRAFT: "Draft",
  CONVERTING: "Converting",
  FAILED: "Failed",
  ARCHIVED: "Archived",
};

export const STATUS_TONE: Readonly<Record<TitleStatus, StatusTone>> = {
  PUBLISHED: "ok",
  DRAFT: "plain",
  CONVERTING: "busy",
  FAILED: "bad",
  ARCHIVED: "warn",
};

export function lengthText(title: Title): string {
  if (title.videoCount === 0) return "No video yet";
  if (title.kind === "SERIES") return countText(title.videoCount, "episode");
  return title.runtimeSeconds === null ? "Length not known yet" : formatDuration(title.runtimeSeconds);
}

export function categoryText(title: Title): string {
  return title.category ?? "No category";
}
