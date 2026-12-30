import type * as zod from "zod";
import type { NEW_UPLOAD_SCHEMA } from "../uploadSchemas";

export type NewUpload = zod.output<typeof NEW_UPLOAD_SCHEMA>;

export type UploadRecord = Readonly<{
  videoId: string;
  uploadedById: string;
  fileName: string;
  sizeBytes: number;
}>;
