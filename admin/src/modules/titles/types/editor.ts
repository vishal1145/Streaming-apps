import type * as zod from "zod";
import type { NEW_TITLE_SCHEMA, TITLE_DETAILS_SCHEMA } from "../schemas/titleSchemas";
import type { TitleKind, TitleStatus } from "@/entities/title";

export type TitleView = "wall" | "list";

export type KindFilter = TitleKind | "ALL";

export type StatusFilter = TitleStatus | "ALL";

export type TitleTab = "videos" | "details" | "artwork" | "subtitles" | "scenes";

export type NewTitleForm = zod.infer<typeof NEW_TITLE_SCHEMA>;

export type TitleDetailsInput = zod.input<typeof TITLE_DETAILS_SCHEMA>;

export type TitleDetailsForm = zod.output<typeof TITLE_DETAILS_SCHEMA>;

export type Quality = "480p" | "720p" | "1080p";

export type QualityState = "ready" | "converting" | "waiting" | "failed";

export type TitleVideo = Readonly<{
  id: string;
  name: string;
  note: string;
  isTrailer: boolean;
  runtimeSeconds: number;
  qualities: Readonly<Record<Quality, QualityState>>;
}>;

export type Subtitle = Readonly<{ id: string; language: string; code: string; lineCount: number }>;

export type Scene = Readonly<{ id: string; name: string; startsAtSeconds: number }>;

export type TitleMedia = Readonly<{
  videos: readonly TitleVideo[];
  subtitles: readonly Subtitle[];
  scenes: readonly Scene[];
}>;
