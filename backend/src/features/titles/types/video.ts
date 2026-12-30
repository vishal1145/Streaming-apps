import type * as zod from "zod";
import type { SCENES_BODY_SCHEMA } from "../videoSchemas";

export type VideoWanted = Readonly<{
  titleId: string;
  kind: "FEATURE" | "EPISODE" | "TRAILER";
  episodeNumber?: number;
}>;

export type NewVideo = VideoWanted & Readonly<{ name: string; needsAccount: boolean }>;

export type VideoChange = Readonly<{ name?: string; episodeNumber?: number }>;

export type SceneList = zod.output<typeof SCENES_BODY_SCHEMA>["scenes"];

export type NewSubtitle = Readonly<{ videoId: string; language: string; label: string; filePath: string }>;
