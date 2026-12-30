"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSavedFilms } from "@/features/library";
import { HomeIcon, MyListIcon } from "@/shared/components/icons/navigationIcons";
import { Still } from "@/shared/components/ui/Still";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { RailLink } from "./RailLink";

export function Rail() {
  const pathname = usePathname();
  const savedFilms = useSavedFilms();

  return (
    <nav
      aria-label="Main"
      className="dimmable z-20 flex flex-col items-center gap-1.5 rounded-2xl bg-panel py-3 max-sm:hidden"
    >
      <RailLink href={APP_ROUTES.home} name="Home" isCurrent={pathname === APP_ROUTES.home}>
        <HomeIcon className="size-5.5" />
      </RailLink>
      <RailLink href={APP_ROUTES.myList} name="My list" isCurrent={pathname === APP_ROUTES.myList}>
        <MyListIcon className="size-5.5" />
      </RailLink>
      <hr className="my-1.5 w-8 border-raised" />
      {savedFilms.map((film) => (
        <RailLink key={film.id} href={APP_ROUTES.watch(film.slug)} name={film.name}>
          <Still imageUrl={film.backdropUrl} sizes="44px" frame="size-11 rounded-lg" />
        </RailLink>
      ))}
      <Link href={APP_ROUTES.myList} className="sr-only focus:not-sr-only">
        See the whole list
      </Link>
    </nav>
  );
}
