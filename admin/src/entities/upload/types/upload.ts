import type { BodyOf, DataOf } from "@/core/http";

export type Upload = DataOf<"/admin/uploads">[number] & Readonly<{ isPaused: boolean }>;

export type VideoKind = BodyOf<"/admin/uploads", "post">["videoKind"];

export type NewUpload = Readonly<{
  titleId: string;
  videoKind: VideoKind;
  episodeNumber?: number;
  files: readonly File[];
}>;

export type FileForUpload = Readonly<{ uploadId: string; file: File }>;
