import { classNames } from "@/shared/lib/classNames";
import type { Quality, QualityState } from "../types/editor";
import type { QualityMarksProps } from "../types/props";

const _QUALITIES: readonly Quality[] = ["480p", "720p", "1080p"];

const _CLASS_BY_STATE: Record<QualityState, string> = {
  ready: "bg-strong text-inverse",
  converting: "bg-accent text-ink-950",
  waiting: "bg-raised text-soft",
  failed: "bg-bad text-inverse",
};

export function QualityMarks({ video }: QualityMarksProps) {
  return (
    <ul className="flex gap-0.75" aria-label={`Qualities of ${video.name}`}>
      {_QUALITIES.map((quality) => (
        <li
          key={quality}
          title={`${quality}: ${video.qualities[quality]}`}
          className={classNames(
            "rounded-xs px-1.5 font-mono text-xs/5.5 font-medium",
            _CLASS_BY_STATE[video.qualities[quality]],
          )}
        >
          {quality}
          <span className="sr-only"> {video.qualities[quality]}</span>
        </li>
      ))}
    </ul>
  );
}
