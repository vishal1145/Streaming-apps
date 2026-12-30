import { database } from "@/core/database";
import type { UploadRecord } from "./types/upload";

const _UPLOADS_SHOWN = 50;

export async function createUpload(upload: UploadRecord): Promise<string> {
  const { id } = await database.upload.create({
    data: { ...upload, sizeBytes: BigInt(upload.sizeBytes), storagePath: "" },
    select: { id: true },
  });
  await database.upload.update({ where: { id }, data: { storagePath: id } });
  return id;
}

export async function findUploads() {
  return database.upload.findMany({
    where: { status: { not: "CANCELLED" } },
    orderBy: { createdAt: "desc" },
    take: _UPLOADS_SHOWN,
    include: {
      video: { select: { name: true, title: { select: { id: true, name: true, backdropPath: true } } } },
      transcodeJobs: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
}

export async function findUpload(uploadId: string) {
  return database.upload.findUnique({ where: { id: uploadId } });
}

export async function markReceived(uploadId: string): Promise<string | null> {
  const { count } = await database.upload.updateMany({
    where: { id: uploadId, status: "RECEIVING" },
    data: { status: "RECEIVED" },
  });
  if (count === 0) return null;
  const upload = await database.upload.findUniqueOrThrow({ where: { id: uploadId }, select: { videoId: true } });
  return upload.videoId;
}

export async function deleteUpload(uploadId: string): Promise<void> {
  await database.upload.delete({ where: { id: uploadId } });
}

export async function findUnfinishedBefore(startedBefore: Date) {
  return database.upload.findMany({
    where: { status: "RECEIVING", createdAt: { lt: startedBefore } },
    select: { id: true },
  });
}
