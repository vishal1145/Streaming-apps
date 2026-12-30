import type * as zod from "zod";
import type { BodyOf, DataOf } from "@/core/http";
import type { TitleKind, TitleStatus } from "@/entities/title";
import type { NEW_TITLE_SCHEMA, TITLE_DETAILS_SCHEMA } from "../schemas/titleSchemas";

export type TitleView = "wall" | "list";

export type KindFilter = TitleKind | "ALL";

export type StatusFilter = TitleStatus | "ALL";

export type TitleTab = "videos" | "details" | "artwork" | "subtitles" | "scenes";

export type NewTitleForm = zod.infer<typeof NEW_TITLE_SCHEMA>;

export type TitleDetailsInput = zod.input<typeof TITLE_DETAILS_SCHEMA>;

export type TitleDetailsForm = zod.output<typeof TITLE_DETAILS_SCHEMA>;

export type TitleVideo = DataOf<"/admin/titles/{titleId}/videos">[number];

export type NewSubtitle = Readonly<{ videoId: string; language: string; label: string; file: File }>;

export type SubtitleChoice = Readonly<{ videoId: string; language: string }>;

export type SceneList = BodyOf<"/admin/videos/{videoId}/scenes", "put">["scenes"];

export type SceneChange = Readonly<{ videoId: string; scenes: SceneList }>;
