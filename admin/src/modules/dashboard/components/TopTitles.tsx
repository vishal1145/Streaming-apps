import { Link } from "react-router";
import { Section } from "@/shared/components/layout/Section";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { APP_ROUTES, titlePath } from "@/shared/constants/appRoutes";
import { formatWhole } from "@/shared/lib/countText";
import type { WatchingNowProps } from "../types/props";

export function TopTitles({ titles }: WatchingNowProps) {
  return (
    <Section
      title="Top this week"
      action={
        <Link to={APP_ROUTES.reports} className="text-sm font-bold text-soft hover:text-strong hover:underline">
          All reports
        </Link>
      }
    >
      <ol className="slim-scroll flex gap-4 overflow-x-auto pb-3">
        {titles.map((title, position) => (
          <li key={title.titleId} className="w-48 shrink-0 sm:w-58">
            <Link
              to={titlePath(title.titleId)}
              className="block rounded-xl focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="relative block overflow-hidden rounded-xl">
                <Thumbnail
                  imageUrl={title.backdropUrl}
                  size="full"
                  className="transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute bottom-0 left-2.5 font-display text-7xl/tight text-white drop-shadow-lg">
                  {position + 1}
                </span>
              </span>
              <b className="mt-2.5 block truncate">{title.name}</b>
              <span className="text-soft">{formatWhole(title.count)} views</span>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}
