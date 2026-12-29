export type TitleKind = "FILM" | "SERIES" | "SHORT";

export type TitleStatus = "PUBLISHED" | "DRAFT" | "CONVERTING" | "FAILED" | "ARCHIVED";

export type Title = Readonly<{
  id: string;
  name: string;
  kind: TitleKind;
  status: TitleStatus;
  category: string;
  language: string;
  year: number;
  synopsis: string;
  ageRating: string;
  tint: string;
  artworkUrl: string;
  videoCount: number;
  runtimeSeconds: number | null;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  updatedAt: string;
}>;

export type TitleDetails = Pick<Title, "name" | "synopsis" | "kind" | "year" | "language" | "ageRating" | "category">;

export type TitleChange = Partial<Omit<Title, "id" | "updatedAt">>;

export type TitleUpdate = Readonly<{ titleId: string; change: TitleChange }>;

export type NewTitle = Pick<Title, "name" | "kind">;
