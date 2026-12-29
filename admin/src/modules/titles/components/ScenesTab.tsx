import { classNames } from "@/shared/lib/classNames";
import { formatClock } from "@/shared/lib/formatters";
import type { TitleMediaProps } from "../types/props";

const _FULL_PERCENT = 100;
const _LABEL_FLIPS_AFTER_PERCENT = 70;

export function ScenesTab({ title, media }: TitleMediaProps) {
  const runtime = title.runtimeSeconds ?? 0;
  if (media.scenes.length === 0 || runtime === 0) {
    return <p className="text-lg text-soft">Scenes are added once the video is uploaded.</p>;
  }

  return (
    <section>
      <h2 className="text-xl font-extrabold tracking-tight">Scenes</h2>
      <p className="mt-1 text-soft">Markers a viewer can jump to from the player.</p>
      <ol className="relative mt-6 h-32 before:absolute before:inset-x-0 before:top-2.5 before:h-1.5 before:rounded-full before:bg-raised">
        {media.scenes.map((scene, position) => {
          const percent = (scene.startsAtSeconds / runtime) * _FULL_PERCENT;
          return (
            <li
              key={scene.id}
              style={{ left: `${percent}%` }}
              className={classNames(
                "absolute top-0 border-accent px-2",
                percent > _LABEL_FLIPS_AFTER_PERCENT ? "-translate-x-full border-r-2 text-right" : "border-l-2",
                position % 2 === 0 ? "pt-7" : "pt-18",
              )}
            >
              <span className="block text-sm font-semibold whitespace-nowrap">{scene.name}</span>
              <span className="block font-mono text-xs text-soft">{formatClock(scene.startsAtSeconds)}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
