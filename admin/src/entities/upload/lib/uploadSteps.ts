import type { Upload } from "../types/upload";

export const UPLOAD_STEPS = ["Upload", "Check", "480p", "720p", "1080p"] as const;

const _STEP_IN_PROGRESS = ["Uploading", "Checking", "Making 480p", "Making 720p", "Making 1080p", "Ready"] as const;
const _FULL_PERCENT = 100;

export function isFinished(upload: Upload): boolean {
  return upload.step >= UPLOAD_STEPS.length;
}

export function isMoving(upload: Upload): boolean {
  return !isFinished(upload) && upload.problem === null;
}

export function progressText(upload: Upload): string {
  if (upload.isPaused) return "Paused";
  return `${_STEP_IN_PROGRESS[upload.step]} ${upload.stepPercent}%`;
}

export function overallPercent(upload: Upload): number {
  return ((upload.step + upload.stepPercent / _FULL_PERCENT) / UPLOAD_STEPS.length) * _FULL_PERCENT;
}
