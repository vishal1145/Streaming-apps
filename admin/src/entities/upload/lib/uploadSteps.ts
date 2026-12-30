import type { Upload } from "../types/upload";

export const UPLOAD_STEPS = ["Upload", "Check", "480p", "720p", "1080p"] as const;

const _FULL_PERCENT = 100;
const _CHECK_POSITION = 1;

const _STEP_POSITION: Readonly<Record<NonNullable<Upload["currentStep"]>, number>> = {
  UPLOAD: _CHECK_POSITION,
  CHECK: _CHECK_POSITION,
  MAKE_480P: 2,
  MAKE_720P: 3,
  MAKE_1080P: 4,
  MAKE_2160P: 4,
  READY: UPLOAD_STEPS.length,
};

export const STEP_TEXT: Readonly<Record<NonNullable<Upload["currentStep"]>, string>> = {
  UPLOAD: "Waiting to be checked",
  CHECK: "Checking",
  MAKE_480P: "Making 480p",
  MAKE_720P: "Making 720p",
  MAKE_1080P: "Making 1080p",
  MAKE_2160P: "Making 4K",
  READY: "Ready",
};

export function isFinished(upload: Upload): boolean {
  return upload.stage === "DONE";
}

export function isMoving(upload: Upload): boolean {
  return upload.stage !== "DONE" && upload.stage !== "FAILED";
}

export function uploadName({ titleName, videoName }: Upload): string {
  return titleName === videoName ? titleName : `${titleName} · ${videoName}`;
}

export function stepPosition({ stage, currentStep }: Upload): number {
  if (stage === "RECEIVING") return 0;
  return stage === "DONE" ? UPLOAD_STEPS.length : _STEP_POSITION[currentStep ?? "CHECK"];
}

export function stepPercent({ stage, receivedBytes, sizeBytes, progressPercent }: Upload): number {
  return stage === "RECEIVING" ? Math.floor((receivedBytes / sizeBytes) * _FULL_PERCENT) : progressPercent;
}

export function progressText(upload: Upload): string {
  if (upload.isPaused) return "Paused";
  const stepText = upload.stage === "RECEIVING" ? "Uploading" : STEP_TEXT[upload.currentStep ?? "UPLOAD"];
  return `${stepText} ${stepPercent(upload)}%`;
}

export function overallPercent(upload: Upload): number {
  return ((stepPosition(upload) + stepPercent(upload) / _FULL_PERCENT) / UPLOAD_STEPS.length) * _FULL_PERCENT;
}
