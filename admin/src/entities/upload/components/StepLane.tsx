import { classNames } from "@/shared/lib/classNames";
import { UPLOAD_STEPS } from "../lib/uploadSteps";
import type { UploadProps } from "../types/props";
import type { Upload } from "../types/upload";

function _stepClass(upload: Upload, position: number): string {
  if (position < upload.step) return "bg-strong";
  if (position === upload.step && upload.problem !== null) return "lane-failed";
  return "bg-raised";
}

export function StepLane({ upload }: UploadProps) {
  return (
    <ol aria-label={`Steps of ${upload.titleName}`} className="grid grid-cols-5 gap-0.75">
      {UPLOAD_STEPS.map((step, position) => (
        <li
          key={step}
          className={classNames("relative h-6.5 overflow-hidden rounded-xs", _stepClass(upload, position))}
        >
          <span className="sr-only">{step}</span>
          {position === upload.step && upload.problem === null ? (
            <span
              style={{ width: `${upload.stepPercent}%` }}
              className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-1000 ease-linear"
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
