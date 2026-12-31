import type { Readable } from "node:stream";

export type OpenedFile = Readonly<{ contents: Readable; contentType: string; sizeBytes: number | undefined }>;

export type S3Settings = Readonly<{ bucket: string; folder: string }>;
