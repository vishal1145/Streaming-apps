import { api } from "@/core/http";
import { isSending, pauseSending, resumeSending, sendFile, stopSending } from "../lib/fileSender";
import type { NewUpload, Upload } from "../types/upload";

export async function fetchUploads(): Promise<readonly Upload[]> {
  const uploads = await api.get("/admin/uploads");
  return uploads.map((upload) => ({ ...upload, isPaused: upload.stage === "RECEIVING" && !isSending(upload.id) }));
}

export async function startUploads({ titleId, videoKind, episodeNumber, files }: NewUpload): Promise<void> {
  for (const file of files) {
    const wanted = {
      titleId,
      videoKind,
      ...(episodeNumber !== undefined && { episodeNumber }),
      fileName: file.name,
      sizeBytes: file.size,
    };
    const { uploadId } = await api.post("/admin/uploads", { body: wanted });
    sendFile({ uploadId, file });
  }
}

export async function pauseUpload(upload: Upload): Promise<void> {
  if (upload.isPaused) resumeSending(upload.id);
  else await pauseSending(upload.id);
}

export async function retryUpload({ jobId }: Upload): Promise<void> {
  if (jobId !== null) await api.post("/admin/jobs/{jobId}/retry", { path: { jobId } });
}

export async function removeUpload({ id }: Upload): Promise<void> {
  await stopSending(id);
  await api.delete("/admin/uploads/{uploadId}", { path: { uploadId: id } });
}
