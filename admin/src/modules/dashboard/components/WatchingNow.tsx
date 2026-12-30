import { Link } from "react-router";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { titlePath } from "@/shared/constants/appRoutes";
import type { WatchingNowProps } from "../types/props";

const _FULL_PERCENT = 100;

export function WatchingNow({ titles }: WatchingNowProps) {
  const highest = Math.max(1, ...titles.map((title) => title.count));

  return (
    <section aria-label="Watching now">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-extrabold tracking-tight">Watching now</h2>
        <span className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-coral uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent motion-safe:animate-pulse" />
          Live
        </span>
      </div>
      {titles.map((title) => (
        <Link
          key={title.titleId}
          to={titlePath(title.titleId)}
          className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-1.5 py-2 hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Thumbnail imageUrl={title.backdropUrl} />
          <span>
            <b className="block truncate">{title.name}</b>
            <span
              aria-hidden="true"
              style={{ width: `${(title.count / highest) * _FULL_PERCENT}%` }}
              className="mt-1.5 block h-0.75 rounded-xs bg-strong opacity-50 transition-[width] duration-500"
            />
          </span>
          <span className="font-display text-2xl">{title.count}</span>
        </Link>
      ))}
    </section>
  );
}
