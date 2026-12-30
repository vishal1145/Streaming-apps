import type { Upload } from "@/entities/upload";

export type UploadRowProps = Readonly<{ upload: Upload }>;

export type UploadGroupProps = Readonly<{ heading: string; emptyText: string; uploads: readonly Upload[] }>;

export type DropZoneProps = Readonly<{ onFiles: (files: readonly File[]) => void }>;

export type UploadDialogProps = Readonly<{
  files: readonly File[];
  firstTitleId: string | undefined;
  onClose: () => void;
}>;
