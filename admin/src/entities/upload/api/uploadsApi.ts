import { sampleReply } from "@/shared/lib/sampleReply";
import { isMoving } from "../lib/uploadSteps";
import type { Upload, UploadStep } from "../types/upload";
import { SAMPLE_NEW_UPLOAD, SAMPLE_UPLOADS } from "./sampleUploads";

const _PERCENT_PER_LOOK = [3, 34, 6, 6, 6];
const _FULL_PERCENT = 100;
const _LAST_STEP = 5;

let _uploads: Upload[] = SAMPLE_UPLOADS;

function _moveForward(upload: Upload): Upload {
  if (!isMoving(upload) || upload.isPaused) return upload;
  const stepPercent = upload.stepPercent + (_PERCENT_PER_LOOK[upload.step] ?? 0);
  if (stepPercent < _FULL_PERCENT) return { ...upload, stepPercent };
  const step = (upload.step + 1) as UploadStep;
  const isDone = step === _LAST_STEP;
  return {
    ...upload,
    step,
    stepPercent: isDone ? _FULL_PERCENT : 0,
    finishedAt: isDone ? new Date().toISOString() : null,
  };
}

function _change(uploadId: string, change: Partial<Upload>): Promise<void> {
  _uploads = _uploads.map((upload) => (upload.id === uploadId ? { ...upload, ...change } : upload));
  return sampleReply(undefined);
}

export function fetchUploads(): Promise<Upload[]> {
  _uploads = _uploads.map(_moveForward);
  return sampleReply(_uploads);
}

export function startUploads(files: readonly File[]): Promise<void> {
  const started = files.map((file) => ({
    ...SAMPLE_NEW_UPLOAD,
    id: crypto.randomUUID(),
    fileName: file.name,
    sizeBytes: file.size,
  }));
  _uploads = [...started, ..._uploads];
  return sampleReply(undefined);
}

export function pauseUpload(upload: Upload): Promise<void> {
  return _change(upload.id, { isPaused: !upload.isPaused });
}

export function retryUpload(upload: Upload): Promise<void> {
  return _change(upload.id, { problem: null, stepPercent: 0 });
}

export function removeUpload(upload: Upload): Promise<void> {
  _uploads = _uploads.filter((known) => known.id !== upload.id);
  return sampleReply(undefined);
}
