import { KIND_LABEL, STATUS_LABEL } from "@/entities/title";
import type { TitleKind, TitleStatus } from "@/entities/title";
import type { TitleTab } from "../types/editor";

export const KIND_OPTIONS = (Object.keys(KIND_LABEL) as TitleKind[]).map((kind) => ({
  value: kind,
  label: KIND_LABEL[kind],
}));

export const STATUS_OPTIONS = [
  { value: "ALL", label: "Any status" },
  ...(Object.keys(STATUS_LABEL) as TitleStatus[]).map((status) => ({ value: status, label: STATUS_LABEL[status] })),
];

export const AGE_RATING_OPTIONS = ["All ages", "13 and over", "16 and over", "18 and over"].map((rating) => ({
  value: rating,
  label: rating,
}));

export const TITLE_TABS: readonly { value: TitleTab; label: string }[] = [
  { value: "videos", label: "Videos" },
  { value: "details", label: "Details" },
  { value: "artwork", label: "Artwork" },
  { value: "subtitles", label: "Subtitles" },
  { value: "scenes", label: "Scenes" },
];

export const SUBTITLE_LANGUAGES = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
  { value: "mr", label: "Marathi" },
  { value: "gu", label: "Gujarati" },
  { value: "ta", label: "Tamil" },
  { value: "ml", label: "Malayalam" },
  { value: "ar", label: "Arabic" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
];

export const TINTS = ["#1f5a63", "#3a2560", "#7a2d4a", "#2c4580", "#1e5a3c", "#114a80", "#232c66", "#6b4a1e"];
