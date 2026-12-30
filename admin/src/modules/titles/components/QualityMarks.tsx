import { classNames } from "@/shared/lib/classNames";
import { qualityMarksOf } from "../lib/videoQualities";
import type { QualityState } from "../types/quality";
import type { VideoProps } from "../types/props";

const _CLASS_BY_STATE: Record<QualityState, string> = {
  ready: "bg-strong text-inverse",
  converting: "bg-accent text-ink-950",
  waiting: "bg-raised text-soft",
  failed: "bg-bad text-inverse",
};

export function QualityMarks({ video }: VideoProps) {
  return (
    <ul className="flex gap-0.75" aria-label={`Qualities of ${video.name}`}>
      {qualityMarksOf(video).map(({ quality, state }) => (
        <li
          key={quality}
          title={`${quality}: ${state}`}
          className={classNames("rounded-xs px-1.5 font-mono text-xs/5.5 font-medium", _CLASS_BY_STATE[state])}
        >
          {quality}
          <span className="sr-only"> {state}</span>
        </li>
      ))}
    </ul>
  );
}
