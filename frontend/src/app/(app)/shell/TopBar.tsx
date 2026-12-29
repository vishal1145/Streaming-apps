import Link from "next/link";
import { ThemeToggle } from "@/core/theme";
import { SessionMenu } from "@/features/auth";
import { HomeIcon } from "@/shared/components/icons/navigationIcons";
import { Wordmark } from "@/shared/components/ui/Wordmark";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { TopBarProps } from "../../types/props";

export function TopBar({ search }: TopBarProps) {
  return (
    <header className="dimmable relative z-30 grid h-12 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-1.5 lg:grid-cols-[1fr_minmax(0,35rem)_1fr] lg:gap-3">
      <Link
        href={APP_ROUTES.home}
        aria-label="Kissa Originals home"
        className="justify-self-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Wordmark />
      </Link>
      <div className="flex items-center gap-2">
        <Link
          href={APP_ROUTES.home}
          aria-label="Home"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-tile hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent max-sm:hidden"
        >
          <HomeIcon className="size-5.5" />
        </Link>
        {search}
      </div>
      <div className="flex items-center justify-end gap-2">
        <span className="rounded-md border border-dashed border-line px-2 py-0.5 text-xs font-semibold text-soft max-xl:hidden">
          Sample titles
        </span>
        <ThemeToggle />
        <SessionMenu />
      </div>
    </header>
  );
}
