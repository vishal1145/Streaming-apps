import { classNames } from "@/shared/lib/classNames";
import { stepPercent, stepPosition, UPLOAD_STEPS, uploadName } from "../lib/uploadSteps";
import type { UploadProps } from "../types/props";

export function StepLane({ upload }: UploadProps) {
  const currentPosition = stepPosition(upload);
  const hasFailed = upload.stage === "FAILED";

  return (
    <ol aria-label={`Steps of ${uploadName(upload)}`} className="grid grid-cols-5 gap-0.75">
      {UPLOAD_STEPS.map((step, position) => (
        <li
          key={step}
          className={classNames(
            "relative h-6.5 overflow-hidden rounded-xs bg-raised",
            position < currentPosition && "bg-strong",
            position === currentPosition && hasFailed && "lane-failed",
          )}
        >
          <span className="sr-only">{step}</span>
          {position === currentPosition && !hasFailed ? (
            <span
              style={{ width: `${stepPercent(upload)}%` }}
              className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-1000 ease-linear"
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
