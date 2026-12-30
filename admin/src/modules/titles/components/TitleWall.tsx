import { Link } from "react-router";
import { categoryText, KIND_LABEL, STATUS_LABEL } from "@/entities/title";
import { Pager } from "@/shared/components/data/Pager";
import { ChevronRightIcon } from "@/shared/components/icons/commonIcons";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { titlePath } from "@/shared/constants/appRoutes";
import { usePaging } from "@/shared/hooks/usePaging";
import { countText } from "@/shared/lib/countText";
import type { TitleListProps } from "../types/props";

const _TITLES_PER_PAGE = 12;

export function TitleWall({ titles }: TitleListProps) {
  const { page, pageCount, pageRows, goToPage } = usePaging(titles, _TITLES_PER_PAGE);

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]">
        {pageRows.map((title) => (
          <li key={title.id}>
            <Link
              to={titlePath(title.id)}
              className="group/tile -m-2 block rounded-2xl p-2 transition-colors hover:bg-tile focus-visible:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="relative block overflow-hidden rounded-xl">
                <Thumbnail
                  imageUrl={title.backdropUrl}
                  size="full"
                  className="transition-transform duration-300 group-hover/tile:scale-105"
                />
                {title.status === "PUBLISHED" ? null : (
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-black/65 px-2 py-1 text-xs font-bold text-white">
                    {STATUS_LABEL[title.status]}
                  </span>
                )}
                <span className="absolute right-2.5 bottom-2.5 grid size-11 translate-y-2 place-items-center rounded-full bg-accent text-ink-950 opacity-0 transition group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100">
                  <ChevronRightIcon />
                </span>
              </span>
              <b className="mt-2.5 block truncate">{title.name}</b>
              <span className="block truncate text-soft">
                {KIND_LABEL[title.kind]} · {categoryText(title)}
                {title.viewCount > 0 ? ` · ${countText(title.viewCount, "view")}` : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Pager page={page} pageCount={pageCount} onGoToPage={goToPage} />
    </>
  );
}
