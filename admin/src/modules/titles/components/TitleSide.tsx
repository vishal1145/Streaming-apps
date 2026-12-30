import { useTitleActions } from "@/entities/title";
import { PlayIcon, PlusIcon } from "@/shared/components/icons/commonIcons";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { classNames } from "@/shared/lib/classNames";
import { formatWhole } from "@/shared/lib/countText";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import { TINTS } from "../lib/titleOptions";
import type { TitleProps } from "../types/props";

const _HEADING_CLASS = "mb-3 text-xl font-extrabold tracking-tight not-first:mt-8";
const _PREVIEW_BUTTON_CLASS = "inline-flex h-8.5 items-center gap-1.5 rounded-full px-4 text-sm font-bold";

export function TitleSide({ title }: TitleProps) {
  const { update } = useTitleActions();
  const facts = [
    { name: "Views", value: formatWhole(title.viewCount) },
    { name: "Likes", value: formatWhole(title.likeCount) },
    { name: "Comments", value: formatWhole(title.commentCount) },
    { name: "Last change", value: formatTimeAgo(title.updatedAt) },
  ];

  return (
    <>
      <h2 className={_HEADING_CLASS}>How viewers see it</h2>
      <div
        style={{ backgroundImage: `linear-gradient(180deg, ${title.themeColor}, #0a0a0b)` }}
        className="rounded-xl p-3 pb-4 text-white"
      >
        <Thumbnail imageUrl={title.backdropUrl} size="full" className="rounded-lg" />
        <b className="mt-3 block text-xl">{title.name}</b>
        <p className="mt-1 mb-3 text-sm text-white/80">{title.synopsis || "No synopsis yet."}</p>
        <span className="flex gap-1.5">
          <span className={`${_PREVIEW_BUTTON_CLASS} bg-white text-ink-950`}>
            <PlayIcon className="size-4" />
            Play
          </span>
          <span className={`${_PREVIEW_BUTTON_CLASS} bg-white/15`}>
            <PlusIcon className="size-4" />
            My list
          </span>
        </span>
      </div>

      <h2 className={_HEADING_CLASS}>Theme colour</h2>
      <p className="text-sm text-soft">Viewers see their app take this colour while the title is open.</p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {TINTS.map((tint) => (
          <button
            key={tint}
            type="button"
            aria-label={`Use colour ${tint}`}
            aria-pressed={tint === title.themeColor}
            style={{ backgroundColor: tint }}
            onClick={() => update.mutate({ titleId: title.id, change: { themeColor: tint } })}
            className={classNames(
              "size-8.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              tint === title.themeColor && "ring-3 ring-strong ring-inset",
            )}
          />
        ))}
      </div>

      <h2 className={_HEADING_CLASS}>At a glance</h2>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2.5">
        {facts.map((fact) => (
          <div key={fact.name} className="contents">
            <dt className="text-soft">{fact.name}</dt>
            <dd className="text-right font-bold">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
