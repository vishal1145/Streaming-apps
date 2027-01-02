import type { Category } from "@/entities/category";
import type { Title, TitleKind } from "@/entities/title";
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

export type UploadFormInput = Readonly<{
  titles: readonly Title[];
  titleMode: TitleMode;
  selectedTitleId: string;
  draft: NewTitleDraft;
  isTrailer: boolean;
  episodeText: string;
  fileCount: number;
}>;

export type UploadFormState = Readonly<{
  activeTitle: Title | undefined;
  isNewTitle: boolean;
  isSeries: boolean;
  isEpisode: boolean;
  takesOnlyOne: boolean;
  yearError: string | undefined;
  episodeNumber: number | undefined;
  episodeError: string | undefined;
  canSubmit: boolean;
}>;

export type NewTitleFieldsProps = Readonly<{
  draft: NewTitleDraft;
  categories: readonly Category[];
  yearError: string | undefined;
  onChange: (patch: Partial<NewTitleDraft>) => void;
}>;

export type UploadTargetFieldsProps = Readonly<{
  titles: readonly Title[];
  categories: readonly Category[];
  titleMode: TitleMode;
  draft: NewTitleDraft;
  isTrailer: boolean;
  episodeText: string;
  state: UploadFormState;
  onTitleModeChange: (mode: TitleMode) => void;
  onTitleSelect: (titleId: string) => void;
  onDraftChange: (patch: Partial<NewTitleDraft>) => void;
  onTrailerChange: (isTrailer: boolean) => void;
  onEpisodeChange: (episodeText: string) => void;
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
