import type { Category } from "@/entities/category";
import type { TitleKind } from "@/entities/title";
import type { Upload } from "@/entities/upload";

export type UploadRowProps = Readonly<{ upload: Upload }>;

export type UploadGroupProps = Readonly<{ heading: string; emptyText: string; uploads: readonly Upload[] }>;

export type TitleMode = "new" | "existing";

export type NewTitleDraft = Readonly<{
  name: string;
  kind: TitleKind;
  ageRating: string;
  language: string;
  releaseYearText: string;
  category: string;
  openingLine: string;
  synopsis: string;
  publishStatus: "DRAFT" | "PUBLISHED";
}>;

export type NewTitleFieldsProps = Readonly<{
  draft: NewTitleDraft;
  categories: readonly Category[];
  yearError: string | undefined;
  onChange: (patch: Partial<NewTitleDraft>) => void;
}>;

export type DropZoneProps = Readonly<{
  onFiles: (files: readonly File[]) => void;
  onOpen?: () => void;
  isCompact?: boolean;
}>;

export type UploadDialogProps = Readonly<{
  initialFiles: readonly File[];
  firstTitleId: string | undefined;
  onClose: () => void;
}>;
