"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchIcon } from "@/shared/components/icons/commonIcons";
import { HomeIcon, MyListIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { PhoneTabsProps } from "../../types/props";

const _TAB_CLASS =
  "flex min-h-13 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold text-soft aria-[current=page]:bg-tile aria-[current=page]:text-strong focus-visible:outline-2 focus-visible:outline-accent";

function _currentWhen(isCurrent: boolean) {
  return isCurrent ? "page" : undefined;
}

export function PhoneTabs({ onOpenList }: PhoneTabsProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="dimmable grid grid-cols-3 gap-0.5 rounded-2xl bg-panel p-1 sm:hidden">
      <Link href={APP_ROUTES.home} aria-current={_currentWhen(pathname === APP_ROUTES.home)} className={_TAB_CLASS}>
        <HomeIcon />
        Home
      </Link>
      <label htmlFor="search-films" className={_TAB_CLASS}>
        <SearchIcon />
        Search
      </label>
      {onOpenList ? (
        <button type="button" onClick={onOpenList} className={_TAB_CLASS}>
          <MyListIcon />
          My list
        </button>
      ) : (
        <Link
          href={APP_ROUTES.myList}
          aria-current={_currentWhen(pathname === APP_ROUTES.myList)}
          className={_TAB_CLASS}
        >
          <MyListIcon />
          My list
        </Link>
      )}
    </nav>
  );
}
