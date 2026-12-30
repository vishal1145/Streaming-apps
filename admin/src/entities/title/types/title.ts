import type { BodyOf, DataOf } from "@/core/http";

export type Title = DataOf<"/admin/titles">[number];

export type TitleKind = Title["kind"];

export type TitleStatus = Title["status"];

export type TitleChange = BodyOf<"/admin/titles/{titleId}", "patch">;

export type TitleUpdate = Readonly<{ titleId: string; change: TitleChange }>;

export type NewTitle = BodyOf<"/admin/titles", "post">;

export type CreatedTitle = DataOf<"/admin/titles", "post">;

export type ArtworkChange = Readonly<{ titleId: string; kind: "poster" | "backdrop"; image: File }>;
